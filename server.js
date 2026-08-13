import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer } from 'http';
import { Server } from 'socket.io';
import bcrypt from 'bcryptjs';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);

// Enable Socket.io CORS for real-time web socket connections
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

// MongoDB Connection setup
const MONGODB_URI = process.env.MONGODB_URI;

if (MONGODB_URI && MONGODB_URI.trim() !== '') {
  mongoose.connect(MONGODB_URI)
    .then(async () => {
      console.log('✅ Connected to MongoDB Atlas Cluster');
      await seedAdminAccount();
    })
    .catch((err) => console.error('⚠️ MongoDB Connection Error:', err));
} else {
  console.log('ℹ️ User data stored in-memory (Provide MONGODB_URI in .env for Atlas)');
}

// User Mongoose Schema (With Firebase & Google Auth Sync)
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: { type: String, default: 'User' },
  password: { type: String, default: 'FIREBASE_GOOGLE_AUTH' },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  authProvider: { type: String, enum: ['email', 'google'], default: 'email' },
  uid: String,
  photoURL: String,
  otp: String,
  otpExpires: Date,
  resetOtp: String,
  resetOtpExpires: Date,
  isVerified: { type: Boolean, default: true },
  lastLogin: Date,
  loginCount: { type: Number, default: 1 },
  createdAt: { type: Date, default: Date.now }
});

const adminStatusSchema = new mongoose.Schema({
  key: { type: String, default: 'primary', unique: true },
  status: { type: String, enum: ['online', 'offline'], default: 'online' },
  last_seen: { type: Date, default: Date.now }
});

const conversationSchema = new mongoose.Schema({
  conversationId: { type: String, required: true, unique: true },
  visitorId: { type: String, required: true },
  visitorName: { type: String, required: true },
  visitorEmail: { type: String, required: true },
  subject: { type: String, default: 'Portfolio Query' },
  status: { type: String, enum: ['active', 'resolved'], default: 'active' },
  lastMessage: { type: String, default: '' },
  lastMessageAt: { type: Date, default: Date.now },
  unreadCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

const messageSchema = new mongoose.Schema({
  messageId: { type: String, required: true, unique: true },
  conversationId: { type: String, required: true },
  senderType: { type: String, enum: ['visitor', 'admin'], required: true },
  senderName: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  readAt: { type: Date, default: null }
});

const User = mongoose.models.User || mongoose.model('User', userSchema);
const AdminStatus = mongoose.models.AdminStatus || mongoose.model('AdminStatus', adminStatusSchema);
const Conversation = mongoose.models.Conversation || mongoose.model('Conversation', conversationSchema);
const Message = mongoose.models.Message || mongoose.model('Message', messageSchema);

// In-Memory Fallbacks & Rate Limiting
const inMemoryOTPs = new Map();
const inMemoryUsers = new Map();
const inMemoryConversations = new Map();
const inMemoryMessages = new Map();
let inMemoryAdminStatus = { status: 'online', last_seen: new Date() };

const loginAttemptsMap = new Map();

const checkRateLimit = (key) => {
  const record = loginAttemptsMap.get(key);
  const now = Date.now();
  if (record) {
    if (record.lockoutUntil && record.lockoutUntil > now) {
      const waitMins = Math.ceil((record.lockoutUntil - now) / (1000 * 60));
      return { allowed: false, message: `Too many attempts. Account temporarily locked. Please try again in ${waitMins} minute(s).` };
    }
    if (record.lockoutUntil && record.lockoutUntil <= now) {
      loginAttemptsMap.delete(key);
    }
  }
  return { allowed: true };
};

const recordFailedAttempt = (key) => {
  const now = Date.now();
  const record = loginAttemptsMap.get(key) || { attempts: 0, lockoutUntil: 0 };
  record.attempts += 1;
  if (record.attempts >= 5) {
    record.lockoutUntil = now + 15 * 60 * 1000;
  }
  loginAttemptsMap.set(key, record);
};

const clearFailedAttempts = (key) => {
  loginAttemptsMap.delete(key);
};

// Seed Admin Account
const seedAdminAccount = async () => {
  try {
    const adminEmail = 'kk3163019@gmail.com';
    const adminPass = '@krishna0858L';
    const hashedPassword = bcrypt.hashSync(adminPass, 10);
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (!existingAdmin) {
      await User.create({
        email: adminEmail,
        name: 'Krishna Kumar (Admin)',
        password: hashedPassword,
        role: 'admin',
        authProvider: 'email',
        isVerified: true,
        loginCount: 0,
        createdAt: new Date()
      });
      console.log(`🔐 Pre-seeded Admin Account (${adminEmail}) in MongoDB Atlas`);
    } else {
      existingAdmin.password = hashedPassword;
      existingAdmin.role = 'admin';
      existingAdmin.isVerified = true;
      await existingAdmin.save();
    }
  } catch (err) {
    console.error('⚠️ Admin seeding error:', err.message);
  }
};

// Helper: Offline Duration
const getOfflineDurationText = (lastSeenDate) => {
  if (!lastSeenDate) return 'Offline';
  const now = new Date();
  const diffMs = now - new Date(lastSeenDate);
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMins / 60);

  if (diffMins < 1) return 'Offline for a few seconds';
  if (diffMins < 60) return `Offline for ${diffMins} minute${diffMins === 1 ? '' : 's'}`;
  if (diffHours < 24) {
    const timeString = new Date(lastSeenDate).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    return `Offline since ${timeString}`;
  }
  const isYesterday = (now.getDate() - new Date(lastSeenDate).getDate()) === 1;
  if (isYesterday) return 'Offline since yesterday';
  return `Offline since ${new Date(lastSeenDate).toLocaleDateString()}`;
};

// Nodemailer Setup
const createTransporter = () => {
  const user = process.env.GMAIL_USER || 'krishna427549@gmail.com';
  const pass = (process.env.GMAIL_APP_PASS || 'zjwnjefnylaeicqk').replace(/\s+/g, '');
  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user, pass }
  });
};

let transporter = createTransporter();

// Helper: Generate ID & OTP
const generateId = (prefix = 'id') => `${prefix}_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

const getAdminStatusFromDB = async () => {
  if (mongoose.connection.readyState === 1) {
    let rec = await AdminStatus.findOne({ key: 'primary' });
    if (!rec) {
      rec = await AdminStatus.create({ key: 'primary', status: 'online', last_seen: new Date() });
    }
    return rec;
  }
  return inMemoryAdminStatus;
};

// ==========================================
// REST AUTHENTICATION ENDPOINTS (Firebase & MongoDB Atlas Sync)
// ==========================================

// 1. FIREBASE GOOGLE AUTH SYNC ENDPOINT (Saves ALL Google users into MongoDB Atlas)
app.post('/api/auth/google-sync', async (req, res) => {
  try {
    const { email, name, uid, photoURL } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: 'Google account email is required' });
    }

    const lowerEmail = email.trim().toLowerCase();
    const now = new Date();
    const isAdmin = lowerEmail === 'kk3163019@gmail.com';
    let userRecord;

    if (mongoose.connection.readyState === 1) {
      let existing = await User.findOne({ email: lowerEmail });
      if (!existing) {
        userRecord = await User.create({
          email: lowerEmail,
          name: name || 'Google User',
          authProvider: 'google',
          uid: uid || '',
          photoURL: photoURL || '',
          role: isAdmin ? 'admin' : 'user',
          isVerified: true,
          lastLogin: now,
          loginCount: 1,
          createdAt: now
        });
        console.log(`🌐 Synced NEW Firebase Google user (${lowerEmail}) into MongoDB Atlas`);
      } else {
        existing.name = name || existing.name;
        existing.authProvider = 'google';
        existing.photoURL = photoURL || existing.photoURL;
        existing.lastLogin = now;
        existing.loginCount = (existing.loginCount || 0) + 1;
        if (isAdmin) existing.role = 'admin';
        userRecord = await existing.save();
        console.log(`🌐 Updated existing Firebase Google user (${lowerEmail}) in MongoDB Atlas`);
      }
    } else {
      let existing = inMemoryUsers.get(lowerEmail);
      if (!existing) {
        userRecord = {
          email: lowerEmail,
          name: name || 'Google User',
          authProvider: 'google',
          uid: uid || '',
          photoURL: photoURL || '',
          role: isAdmin ? 'admin' : 'user',
          isVerified: true,
          lastLogin: now,
          loginCount: 1,
          createdAt: now
        };
      } else {
        existing.lastLogin = now;
        existing.loginCount = (existing.loginCount || 0) + 1;
        userRecord = existing;
      }
      inMemoryUsers.set(lowerEmail, userRecord);
    }

    return res.json({
      success: true,
      message: 'Firebase Google authentication synced with MongoDB Atlas',
      user: {
        email: userRecord.email,
        name: userRecord.name,
        role: userRecord.role,
        authProvider: userRecord.authProvider,
        photoURL: userRecord.photoURL,
        lastLogin: userRecord.lastLogin,
        loginCount: userRecord.loginCount
      }
    });

  } catch (err) {
    console.error('Google Sync Error:', err);
    return res.status(500).json({ success: false, message: 'Server error syncing Google user: ' + err.message });
  }
});

// 2. SIGNUP REQUEST (Email OTP)
app.post('/api/auth/signup-request', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Full name, email address, and password are required.' });
    }

    const lowerEmail = email.trim().toLowerCase();
    const rateCheck = checkRateLimit(lowerEmail);
    if (!rateCheck.allowed) return res.status(429).json({ success: false, message: rateCheck.message });

    if (mongoose.connection.readyState === 1) {
      const existing = await User.findOne({ email: lowerEmail });
      if (existing && existing.isVerified) {
        return res.status(400).json({ success: false, message: 'An account with this email address already exists. Please sign in.' });
      }
    }

    const otp = generateOTP();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
    const hashedPassword = bcrypt.hashSync(password, 10);
    const isAdmin = lowerEmail === 'kk3163019@gmail.com';

    if (mongoose.connection.readyState === 1) {
      await User.findOneAndUpdate(
        { email: lowerEmail },
        {
          email: lowerEmail,
          name,
          password: hashedPassword,
          authProvider: 'email',
          otp,
          otpExpires: expiresAt,
          isVerified: false,
          role: isAdmin ? 'admin' : 'user'
        },
        { upsert: true, returnDocument: 'after' }
      );
    } else {
      inMemoryUsers.set(lowerEmail, {
        email: lowerEmail,
        name,
        password: hashedPassword,
        authProvider: 'email',
        otp,
        otpExpires: expiresAt,
        isVerified: false,
        role: isAdmin ? 'admin' : 'user'
      });
    }

    try {
      await transporter.sendMail({
        from: `"Krishna's Portfolio Security" <${process.env.GMAIL_USER || 'krishna427549@gmail.com'}>`,
        to: lowerEmail,
        subject: `Your Account Verification Code: ${otp}`,
        html: `<p>Your OTP Code is <strong>${otp}</strong></p>`
      });
      return res.json({ success: true, emailSent: true, message: `Verification code sent to ${lowerEmail}` });
    } catch (e) {
      return res.json({ success: true, emailSent: false, displayOtp: otp, message: `OTP Generated: ${otp}` });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// 3. SIGNUP VERIFY OTP
app.post('/api/auth/signup-verify', async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) return res.status(400).json({ success: false, message: 'Email and OTP required.' });

    const lowerEmail = email.trim().toLowerCase();
    const now = new Date();
    let isMatch = false;
    let userRecord = null;

    if (mongoose.connection.readyState === 1) {
      const user = await User.findOne({ email: lowerEmail });
      if (user && user.otp === otp && user.otpExpires > now) {
        isMatch = true;
        user.isVerified = true;
        user.otp = null;
        user.lastLogin = now;
        user.loginCount = 1;
        userRecord = await user.save();
      }
    } else {
      const user = inMemoryUsers.get(lowerEmail);
      if (user && user.otp === otp && user.otpExpires > now) {
        isMatch = true;
        user.isVerified = true;
        user.lastLogin = now;
        user.loginCount = 1;
        userRecord = user;
      }
    }

    if (!isMatch) {
      recordFailedAttempt(lowerEmail);
      return res.status(400).json({ success: false, message: 'Incorrect or expired verification code.' });
    }

    clearFailedAttempts(lowerEmail);
    return res.json({
      success: true,
      message: 'Account verified & logged in successfully!',
      user: {
        email: userRecord.email,
        name: userRecord.name,
        role: userRecord.role,
        authProvider: userRecord.authProvider,
        lastLogin: userRecord.lastLogin,
        loginCount: userRecord.loginCount
      }
    });

  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// 4. LOGIN ENDPOINT (Bcrypt)
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, message: 'Email and password required.' });

    const lowerEmail = email.trim().toLowerCase();
    const rateCheck = checkRateLimit(lowerEmail);
    if (!rateCheck.allowed) return res.status(429).json({ success: false, message: rateCheck.message });

    const now = new Date();
    let userRecord = null;

    if (mongoose.connection.readyState === 1) {
      userRecord = await User.findOne({ email: lowerEmail });
    } else {
      userRecord = inMemoryUsers.get(lowerEmail);
    }

    if (!userRecord || !userRecord.password) {
      recordFailedAttempt(lowerEmail);
      return res.status(400).json({ success: false, message: 'Email or password is incorrect.' });
    }

    const isMatch = bcrypt.compareSync(password, userRecord.password);
    if (!isMatch) {
      recordFailedAttempt(lowerEmail);
      return res.status(400).json({ success: false, message: 'Email or password is incorrect.' });
    }

    clearFailedAttempts(lowerEmail);

    if (mongoose.connection.readyState === 1) {
      userRecord.lastLogin = now;
      userRecord.loginCount = (userRecord.loginCount || 0) + 1;
      await userRecord.save();
    } else {
      userRecord.lastLogin = now;
      userRecord.loginCount = (userRecord.loginCount || 0) + 1;
    }

    return res.json({
      success: true,
      message: 'Signed in successfully!',
      user: {
        email: userRecord.email,
        name: userRecord.name,
        role: userRecord.role,
        authProvider: userRecord.authProvider,
        lastLogin: userRecord.lastLogin,
        loginCount: userRecord.loginCount
      }
    });

  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// 5. GET ALL REGISTERED USERS FOR ADMIN PANEL (Restricted to Admin Only)
app.get('/api/auth/admin-users', async (req, res) => {
  try {
    const { adminPassword, adminEmail } = req.query;
    const isValidAdmin = (adminPassword === 'krishna123' || adminPassword === '@krishna0858L') || (adminEmail && adminEmail.toLowerCase() === 'kk3163019@gmail.com');
    
    if (!isValidAdmin) {
      return res.status(401).json({ success: false, message: 'Unauthorized Admin Access.' });
    }

    let users = [];
    if (mongoose.connection.readyState === 1) {
      users = await User.find({}, '-password').sort({ lastLogin: -1 });
    } else {
      users = Array.from(inMemoryUsers.values()).map(u => ({ ...u, password: undefined }));
    }

    return res.json({ success: true, count: users.length, users });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// 6. DELETE USER FROM ADMIN PANEL
app.delete('/api/auth/admin-user', async (req, res) => {
  try {
    const { targetEmail, adminPassword } = req.body;
    if (adminPassword !== 'krishna123' && adminPassword !== '@krishna0858L') {
      return res.status(401).json({ success: false, message: 'Unauthorized Admin' });
    }

    if (targetEmail.toLowerCase() === 'kk3163019@gmail.com') {
      return res.status(400).json({ success: false, message: 'Cannot delete primary Admin account.' });
    }

    if (mongoose.connection.readyState === 1) {
      await User.deleteOne({ email: targetEmail.toLowerCase() });
      await Conversation.deleteMany({ visitorEmail: targetEmail.toLowerCase() });
    } else {
      inMemoryUsers.delete(targetEmail.toLowerCase());
    }

    console.log(`🗑️ Admin deleted user: ${targetEmail}`);
    return res.json({ success: true, message: `User ${targetEmail} deleted from MongoDB Atlas.` });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// 7. FORGOT & RESET PASSWORD ENDPOINTS
app.post('/api/auth/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email required' });

    const lowerEmail = email.trim().toLowerCase();
    const otp = generateOTP();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    if (mongoose.connection.readyState === 1) {
      const user = await User.findOne({ email: lowerEmail });
      if (!user) return res.json({ success: true, message: 'If account exists, OTP has been sent.' });
      user.resetOtp = otp;
      user.resetOtpExpires = expiresAt;
      await user.save();
    }

    try {
      await transporter.sendMail({
        from: `"Krishna's Security" <${process.env.GMAIL_USER || 'krishna427549@gmail.com'}>`,
        to: lowerEmail,
        subject: `Your Password Reset OTP: ${otp}`,
        html: `<p>Your Reset Code is <strong>${otp}</strong></p>`
      });
      return res.json({ success: true, message: `OTP sent to ${lowerEmail}` });
    } catch (e) {
      return res.json({ success: true, displayOtp: otp, message: `OTP: ${otp}` });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/auth/reset-password', async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    const lowerEmail = email.trim().toLowerCase();
    const now = new Date();

    if (mongoose.connection.readyState === 1) {
      const user = await User.findOne({ email: lowerEmail });
      if (user && user.resetOtp === otp && user.resetOtpExpires > now) {
        user.password = bcrypt.hashSync(newPassword, 10);
        user.resetOtp = null;
        await user.save();
        return res.json({ success: true, message: 'Password updated successfully 🎉.' });
      }
    }
    return res.status(400).json({ success: false, message: 'Invalid or expired OTP code.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

app.delete('/api/auth/account', async (req, res) => {
  try {
    const { email, password } = req.body;
    const lowerEmail = email.trim().toLowerCase();
    if (mongoose.connection.readyState === 1) {
      const user = await User.findOne({ email: lowerEmail });
      if (!user || (user.password !== 'FIREBASE_GOOGLE_AUTH' && !bcrypt.compareSync(password, user.password))) {
        return res.status(400).json({ success: false, message: 'Invalid credentials.' });
      }
      await User.deleteOne({ email: lowerEmail });
    }
    return res.json({ success: true, message: 'Account deleted successfully.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

app.get('/api/chat/user-conversations', async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ success: false, message: 'Email required' });

    let conversations = [];
    if (mongoose.connection.readyState === 1) {
      conversations = await Conversation.find({ visitorEmail: email.trim().toLowerCase() }).sort({ lastMessageAt: -1 });
    }
    return res.json({ success: true, conversations });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// ==========================================
// CHAT & ADMIN OPERATOR APIs
// ==========================================

app.get('/api/chat/admin-status', async (req, res) => {
  try {
    const admin = await getAdminStatusFromDB();
    const isOnline = admin.status === 'online';
    return res.json({
      success: true,
      status: admin.status,
      last_seen: admin.last_seen,
      offlineText: isOnline ? 'Usually replies instantly' : getOfflineDurationText(admin.last_seen),
      displayBadge: isOnline ? '🟢 Online' : '🔴 Offline'
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/chat/admin-status', async (req, res) => {
  try {
    const { status, adminPassword } = req.body;
    if (adminPassword !== 'krishna123' && adminPassword !== '@krishna0858L') {
      return res.status(401).json({ success: false, message: 'Invalid Admin Password' });
    }

    const now = new Date();
    let updatedAdmin;

    if (mongoose.connection.readyState === 1) {
      updatedAdmin = await AdminStatus.findOneAndUpdate(
        { key: 'primary' },
        { status, last_seen: now },
        { upsert: true, returnDocument: 'after' }
      );
    } else {
      inMemoryAdminStatus = { status, last_seen: now };
      updatedAdmin = inMemoryAdminStatus;
    }

    const payload = {
      status: updatedAdmin.status,
      last_seen: updatedAdmin.last_seen,
      offlineText: updatedAdmin.status === 'online' ? 'Usually replies instantly' : getOfflineDurationText(updatedAdmin.last_seen),
      displayBadge: updatedAdmin.status === 'online' ? '🟢 Online' : '🔴 Offline'
    };

    io.emit('admin_status_changed', payload);
    return res.json({ success: true, admin: payload });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/chat/offline-message', async (req, res) => {
  try {
    const { name, email, subject, message, visitorId } = req.body;
    if (!name || !email || !message) return res.status(400).json({ success: false, message: 'Fields required' });

    const convId = generateId('conv');
    const vId = visitorId || generateId('vis');
    const now = new Date();
    let convRecord;
    let msgRecord;

    if (mongoose.connection.readyState === 1) {
      convRecord = await Conversation.create({
        conversationId: convId,
        visitorId: vId,
        visitorName: name,
        visitorEmail: email.toLowerCase(),
        subject: subject || 'Offline Inquiry',
        status: 'active',
        lastMessage: message,
        lastMessageAt: now,
        unreadCount: 1
      });

      msgRecord = await Message.create({
        messageId: generateId('msg'),
        conversationId: convId,
        senderType: 'visitor',
        senderName: name,
        message,
        createdAt: now
      });
    }

    io.emit('admin_new_conversation', { conversation: convRecord, message: msgRecord });
    return res.json({ success: true, message: 'Message sent', conversationId: convId });

  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

app.get('/api/chat/conversations', async (req, res) => {
  try {
    const { status, search } = req.query;
    let filter = {};
    if (status && status !== 'all') filter.status = status;
    if (search && search.trim() !== '') {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ visitorName: regex }, { visitorEmail: regex }, { lastMessage: regex }];
    }

    let conversations = [];
    if (mongoose.connection.readyState === 1) {
      conversations = await Conversation.find(filter).sort({ lastMessageAt: -1 });
    }
    return res.json({ success: true, conversations });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

app.get('/api/chat/messages/:conversationId', async (req, res) => {
  try {
    const { conversationId } = req.params;
    let messages = [];
    if (mongoose.connection.readyState === 1) {
      messages = await Message.find({ conversationId }).sort({ createdAt: 1 });
    }
    return res.json({ success: true, messages });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/chat/reply', async (req, res) => {
  try {
    const { conversationId, message, adminPassword } = req.body;
    if (adminPassword !== 'krishna123' && adminPassword !== '@krishna0858L') {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    const now = new Date();
    let msgRecord;
    let convRecord;

    if (mongoose.connection.readyState === 1) {
      convRecord = await Conversation.findOne({ conversationId });
      msgRecord = await Message.create({
        messageId: generateId('msg'),
        conversationId,
        senderType: 'admin',
        senderName: 'Krishna',
        message,
        createdAt: now
      });
      convRecord.lastMessage = message;
      convRecord.lastMessageAt = now;
      await convRecord.save();
    }

    io.to(conversationId).emit('new_chat_message', msgRecord);
    io.to('admin_room').emit('admin_new_message', { message: msgRecord, conversation: convRecord });
    io.emit('conversation_updated', convRecord);

    return res.json({ success: true, message: msgRecord, conversation: convRecord });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/chat/resolve', async (req, res) => {
  try {
    const { conversationId, status } = req.body;
    if (mongoose.connection.readyState === 1) {
      await Conversation.findOneAndUpdate({ conversationId }, { status });
    }
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// Socket.io Events
io.on('connection', (socket) => {
  socket.on('join_conversation', ({ conversationId }) => {
    if (conversationId) socket.join(conversationId);
  });
  socket.on('join_admin_room', ({ adminPassword }) => {
    if (adminPassword === 'krishna123' || adminPassword === '@krishna0858L') {
      socket.join('admin_room');
    }
  });
  socket.on('send_chat_message', async (data) => {
    const { conversationId, senderType, senderName, message } = data;
    const now = new Date();
    const msgId = generateId('msg');
    let msgRecord;
    let convRecord;

    if (mongoose.connection.readyState === 1) {
      msgRecord = await Message.create({
        messageId: msgId,
        conversationId,
        senderType,
        senderName: senderName || 'Visitor',
        message,
        createdAt: now
      });
      convRecord = await Conversation.findOneAndUpdate(
        { conversationId },
        { lastMessage: message, lastMessageAt: now, $inc: { unreadCount: senderType === 'visitor' ? 1 : 0 } },
        { returnDocument: 'after' }
      );
    }
    io.to(conversationId).emit('new_chat_message', msgRecord);
    io.to('admin_room').emit('admin_new_message', { message: msgRecord, conversation: convRecord });
  });
});

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
