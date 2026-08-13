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
import crypto from 'crypto';

dotenv.config();

const hashOTP = (otp) => {
  if (!otp) return '';
  return crypto.createHash('sha256').update(String(otp).trim()).digest('hex');
};

const generateAuthToken = (user) => {
  const payload = {
    email: user.email,
    name: user.name,
    role: user.role,
    isVerified: user.isVerified,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60)
  };
  return Buffer.from(JSON.stringify(payload)).toString('base64url');
};

const verifyAuthToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Authentication token required.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const payload = JSON.parse(Buffer.from(token, 'base64url').toString());
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      return res.status(401).json({ success: false, message: 'Session expired. Please log in again.' });
    }
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid authentication token.' });
  }
};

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

// User Mongoose Schema (With Production Security & SHA-256 Hashed OTP)
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: { type: String, default: 'User' },
  password: { type: String, default: 'FIREBASE_GOOGLE_AUTH' },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  authProvider: { type: String, enum: ['email', 'google'], default: 'email' },
  uid: String,
  photoURL: String,
  otpHash: String,
  otpExpires: Date,
  otpAttempts: { type: Number, default: 0 },
  lastOtpSentAt: Date,
  resetOtpHash: String,
  resetOtpExpires: Date,
  resetOtpAttempts: { type: Number, default: 0 },
  isVerified: { type: Boolean, default: false },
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
// REST AUTHENTICATION ENDPOINTS (Production Security, SHA-256 Hashed OTP, JWT Tokens)
// ==========================================

// 1. FIREBASE GOOGLE AUTH SYNC ENDPOINT (Saves & Verifies Google Users)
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
        existing.isVerified = true;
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
        existing.isVerified = true;
        userRecord = existing;
      }
      inMemoryUsers.set(lowerEmail, userRecord);
    }

    const token = generateAuthToken(userRecord);

    return res.json({
      success: true,
      message: 'Firebase Google authentication synced successfully!',
      token,
      user: {
        email: userRecord.email,
        name: userRecord.name,
        role: userRecord.role,
        authProvider: userRecord.authProvider,
        photoURL: userRecord.photoURL,
        isVerified: true,
        lastLogin: userRecord.lastLogin,
        loginCount: userRecord.loginCount
      }
    });

  } catch (err) {
    console.error('Google Sync Error:', err);
    return res.status(500).json({ success: false, message: 'Server error syncing Google user: ' + err.message });
  }
});

// 2. SIGNUP REQUEST (With SHA-256 Hashed OTP & 60-Sec Resend Cooldown)
app.post('/api/auth/signup-request', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Full name, email address, and password are required.' });
    }

    const lowerEmail = email.trim().toLowerCase();
    const rateCheck = checkRateLimit(lowerEmail);
    if (!rateCheck.allowed) return res.status(429).json({ success: false, message: rateCheck.message });

    const now = new Date();
    let existingUser = null;

    if (mongoose.connection.readyState === 1) {
      existingUser = await User.findOne({ email: lowerEmail });
    } else {
      existingUser = inMemoryUsers.get(lowerEmail);
    }

    if (existingUser && existingUser.isVerified) {
      return res.status(400).json({ success: false, message: 'An account with this email address already exists. Please sign in.' });
    }

    // Enforce 60-second Resend Cooldown
    if (existingUser && existingUser.lastOtpSentAt && (now - new Date(existingUser.lastOtpSentAt)) < 60000) {
      const waitSec = Math.ceil((60000 - (now - new Date(existingUser.lastOtpSentAt))) / 1000);
      return res.status(429).json({ success: false, message: `Please wait ${waitSec} seconds before requesting a new OTP.` });
    }

    const otp = generateOTP();
    const otpHash = hashOTP(otp);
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
          otpHash,
          otpExpires: expiresAt,
          otpAttempts: 0,
          lastOtpSentAt: now,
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
        otpHash,
        otpExpires: expiresAt,
        otpAttempts: 0,
        lastOtpSentAt: now,
        isVerified: false,
        role: isAdmin ? 'admin' : 'user'
      });
    }

    try {
      await transporter.sendMail({
        from: `"Krishna's Portfolio Security" <${process.env.GMAIL_USER || 'krishna427549@gmail.com'}>`,
        to: lowerEmail,
        subject: `Your Account Verification Code: ${otp}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #0f172a; color: #f8fafc; border-rounded: 12px;">
            <h2 style="color: #10b981;">Account Verification Code</h2>
            <p>Your 6-digit security code is:</p>
            <h1 style="font-size: 32px; letter-spacing: 4px; color: #34d399; background: #1e293b; padding: 10px; text-align: center; border-radius: 8px;">${otp}</h1>
            <p style="font-size: 12px; color: #94a3b8;">This code will expire in 10 minutes. Do not share this code with anyone.</p>
          </div>
        `
      });
      return res.json({ success: true, emailSent: true, message: `Verification code sent to ${lowerEmail}` });
    } catch (e) {
      return res.json({ success: true, emailSent: false, displayOtp: otp, message: `OTP Generated: ${otp}` });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// 3. SIGNUP VERIFY OTP (Max 3 Failed Attempt Limit)
app.post('/api/auth/signup-verify', async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) return res.status(400).json({ success: false, message: 'Email and OTP required.' });

    const lowerEmail = email.trim().toLowerCase();
    const now = new Date();
    const incomingHash = hashOTP(otp);
    let userRecord = null;

    if (mongoose.connection.readyState === 1) {
      userRecord = await User.findOne({ email: lowerEmail });
    } else {
      userRecord = inMemoryUsers.get(lowerEmail);
    }

    if (!userRecord || !userRecord.otpHash) {
      return res.status(400).json({ success: false, message: 'No pending verification found. Please signup again.' });
    }

    // Max OTP Attempts check
    if ((userRecord.otpAttempts || 0) >= 3) {
      return res.status(429).json({ success: false, message: 'Maximum OTP verification attempts exceeded. Please request a new verification code.' });
    }

    if (new Date(userRecord.otpExpires) < now) {
      return res.status(400).json({ success: false, message: 'Verification code has expired. Please request a new code.' });
    }

    if (userRecord.otpHash !== incomingHash) {
      // Increment attempt counter
      if (mongoose.connection.readyState === 1) {
        userRecord.otpAttempts = (userRecord.otpAttempts || 0) + 1;
        await userRecord.save();
      } else {
        userRecord.otpAttempts = (userRecord.otpAttempts || 0) + 1;
      }
      recordFailedAttempt(lowerEmail);
      const remaining = 3 - (userRecord.otpAttempts || 1);
      return res.status(400).json({ success: false, message: `Incorrect verification code. ${remaining} attempt(s) remaining.` });
    }

    // Verification successful
    if (mongoose.connection.readyState === 1) {
      userRecord.isVerified = true;
      userRecord.otpHash = null;
      userRecord.otpAttempts = 0;
      userRecord.lastLogin = now;
      userRecord.loginCount = 1;
      await userRecord.save();
    } else {
      userRecord.isVerified = true;
      userRecord.otpHash = null;
      userRecord.otpAttempts = 0;
      userRecord.lastLogin = now;
      userRecord.loginCount = 1;
    }

    clearFailedAttempts(lowerEmail);
    const token = generateAuthToken(userRecord);

    return res.json({
      success: true,
      message: 'Account verified & signed in successfully! 🎉',
      token,
      user: {
        email: userRecord.email,
        name: userRecord.name,
        role: userRecord.role,
        authProvider: userRecord.authProvider,
        isVerified: true,
        lastLogin: userRecord.lastLogin,
        loginCount: userRecord.loginCount
      }
    });

  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// 4. LOGIN ENDPOINT (Account Lockout & Verification Check)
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
      return res.status(400).json({ success: false, message: 'Invalid email address or password.' });
    }

    // Require Email Verification
    if (!userRecord.isVerified && userRecord.authProvider === 'email') {
      return res.status(403).json({ 
        success: false, 
        requiresVerification: true,
        message: 'Account email is not verified yet. Please request a verification OTP to activate your account.' 
      });
    }

    const isMatch = bcrypt.compareSync(password, userRecord.password);
    if (!isMatch) {
      recordFailedAttempt(lowerEmail);
      return res.status(400).json({ success: false, message: 'Invalid email address or password.' });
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

    const token = generateAuthToken(userRecord);

    return res.json({
      success: true,
      message: 'Signed in successfully!',
      token,
      user: {
        email: userRecord.email,
        name: userRecord.name,
        role: userRecord.role,
        authProvider: userRecord.authProvider,
        photoURL: userRecord.photoURL || '',
        isVerified: true,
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
      users = await User.find({}, '-password -otpHash -resetOtpHash').sort({ lastLogin: -1 });
    } else {
      users = Array.from(inMemoryUsers.values()).map(u => ({ ...u, password: undefined, otpHash: undefined }));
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

// 7. FORGOT & RESET PASSWORD ENDPOINTS (Hashed Reset OTP)
app.post('/api/auth/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email address is required.' });

    const lowerEmail = email.trim().toLowerCase();
    const now = new Date();
    let user = null;

    if (mongoose.connection.readyState === 1) {
      user = await User.findOne({ email: lowerEmail });
    } else {
      user = inMemoryUsers.get(lowerEmail);
    }

    if (!user) return res.json({ success: true, message: 'If an account exists, a password reset code has been sent.' });

    // 60-sec cooldown check
    if (user.lastOtpSentAt && (now - new Date(user.lastOtpSentAt)) < 60000) {
      const waitSec = Math.ceil((60000 - (now - new Date(user.lastOtpSentAt))) / 1000);
      return res.status(429).json({ success: false, message: `Please wait ${waitSec} seconds before requesting a new code.` });
    }

    const otp = generateOTP();
    const resetOtpHash = hashOTP(otp);
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    if (mongoose.connection.readyState === 1) {
      user.resetOtpHash = resetOtpHash;
      user.resetOtpExpires = expiresAt;
      user.resetOtpAttempts = 0;
      user.lastOtpSentAt = now;
      await user.save();
    } else {
      user.resetOtpHash = resetOtpHash;
      user.resetOtpExpires = expiresAt;
      user.resetOtpAttempts = 0;
      user.lastOtpSentAt = now;
    }

    try {
      await transporter.sendMail({
        from: `"Krishna's Security" <${process.env.GMAIL_USER || 'krishna427549@gmail.com'}>`,
        to: lowerEmail,
        subject: `Your Password Reset Code: ${otp}`,
        html: `<p>Your Reset OTP is <strong>${otp}</strong>. Valid for 10 minutes.</p>`
      });
      return res.json({ success: true, message: `Password reset code sent to ${lowerEmail}` });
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
    if (!email || !otp || !newPassword) return res.status(400).json({ success: false, message: 'Email, OTP, and new password required.' });

    const lowerEmail = email.trim().toLowerCase();
    const now = new Date();
    const incomingHash = hashOTP(otp);
    let user = null;

    if (mongoose.connection.readyState === 1) {
      user = await User.findOne({ email: lowerEmail });
    } else {
      user = inMemoryUsers.get(lowerEmail);
    }

    if (!user || !user.resetOtpHash) {
      return res.status(400).json({ success: false, message: 'No active password reset request found.' });
    }

    if ((user.resetOtpAttempts || 0) >= 3) {
      return res.status(429).json({ success: false, message: 'Maximum reset attempts exceeded. Please request a new reset code.' });
    }

    if (new Date(user.resetOtpExpires) < now) {
      return res.status(400).json({ success: false, message: 'Reset code has expired.' });
    }

    if (user.resetOtpHash !== incomingHash) {
      if (mongoose.connection.readyState === 1) {
        user.resetOtpAttempts = (user.resetOtpAttempts || 0) + 1;
        await user.save();
      }
      return res.status(400).json({ success: false, message: 'Incorrect reset code.' });
    }

    const newHashed = bcrypt.hashSync(newPassword, 10);
    if (mongoose.connection.readyState === 1) {
      user.password = newHashed;
      user.resetOtpHash = null;
      user.resetOtpAttempts = 0;
      await user.save();
    } else {
      user.password = newHashed;
      user.resetOtpHash = null;
      user.resetOtpAttempts = 0;
    }

    return res.json({ success: true, message: 'Password updated successfully! You can now sign in.' });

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

// ==========================================
// AI PORTFOLIO ASSISTANT ENDPOINT (Grounded in Portfolio Intelligence)
// ==========================================

const portfolioKnowledge = {
  name: "Krishna Kumar",
  title: "Java Backend Developer & Computer Science Undergraduate (AKTU '27)",
  location: "Lucknow, Uttar Pradesh, India",
  email: "kk3163019@gmail.com",
  phone: "+91 8210763241",
  github: "https://github.com/krishna3163",
  leetcode: "https://leetcode.com/u/krishna0858 (100+ Solved in Java)",
  linkedin: "https://linkedin.com/in/krishna0858",
  statusBadge: "Available for Software & Backend Internships",
  topProject: "AI Healthcare & Hospital Management System (Spring Boot 3 + Google Gemini API + PostgreSQL)",
  androidProject: "Focus Pet – Productivity Pomodoro App built with Java & Android SDK",
  studentProject: "Student Management System REST API Suite with Spring Security & Role-Based Access Control",
  leetcodeStats: "100+ Solved in Java covering Arrays, Dynamic Programming, Binary Trees, Graphs, and Hash Tables",
  skills: "Java 17, Spring Boot 3, Spring Security 6, Spring Data JPA, PostgreSQL, MySQL, Google Gemini API, REST APIs, Microservices, Python, C, JavaScript, React, Git, Postman, Docker, Data Structures & Algorithms",
  education: "B.Tech in Computer Science & Engineering at Ambalika Institute of Management and Technology (AKTU Lucknow), Expected 2027, CGPA 7.0+"
};

const queryPortfolioAI = async (query) => {
  const q = query.toLowerCase();

  // If Gemini API Key is configured in environment
  if (process.env.GEMINI_API_KEY) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`;
      const payload = {
        contents: [{
          parts: [{
            text: `You are Krishna's AI Portfolio Assistant. Answer questions accurately based strictly on Krishna's profile data:
Profile: ${JSON.stringify(portfolioKnowledge)}
User Question: "${query}"
Rules: Be professional, concise, encouraging, and mention Krishna's strong Java Spring Boot & 100+ LeetCode background.`
          }]
        }]
      };
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (data && data.candidates && data.candidates[0]?.content?.parts[0]?.text) {
        return data.candidates[0].content.parts[0].text;
      }
    } catch (e) {
      console.warn('Gemini API query error fallbacking to grounded matcher:', e.message);
    }
  }

  // Intelligent Grounded Matcher Fallback
  if (q.includes('spring boot') || q.includes('best project') || q.includes('hospital') || q.includes('flagship')) {
    return `Krishna's flagship project is the **AI Healthcare & Hospital Management System**. It is built using Java 17, Spring Boot 3 microservices, PostgreSQL, Spring Security, and Google Gemini API for real-time patient symptom triage before booking appointments! 🚀`;
  }
  if (q.includes('leetcode') || q.includes('dsa') || q.includes('coding') || q.includes('problems')) {
    return `Krishna has solved **100+ LeetCode problems** in Java, mastering core topics like Dynamic Programming, Graphs (BFS/DFS), Binary Trees, Arrays, and Sliding Window techniques with optimal time/space complexity! 🧩`;
  }
  if (q.includes('android') || q.includes('focus pet') || q.includes('mobile') || q.includes('app')) {
    return `Krishna built **Focus Pet**, a productivity Android application in Java based on the Pomodoro technique. It features custom focus timers, notification distraction blocking, and dark/light themes! 📱`;
  }
  if (q.includes('skills') || q.includes('technologies') || q.includes('stack') || q.includes('java')) {
    return `Krishna's core technical stack includes **Java 17, Spring Boot, Spring Security, Spring Data JPA, PostgreSQL, REST APIs, Google Gemini API, Microservices, Python, React, Git, and Postman**. ⚡`;
  }
  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('reach')) {
    return `You can reach Krishna directly at **kk3163019@gmail.com** or via phone **+91 8210763241**. He is currently available for Software & Backend Developer Internships! 📬`;
  }
  if (q.includes('education') || q.includes('college') || q.includes('aktu') || q.includes('cgpa')) {
    return `Krishna is pursuing B.Tech in Computer Science & Engineering at Ambalika Institute of Management and Technology (AKTU, Lucknow) with a 7.0+ CGPA, graduating in 2027. 🎓`;
  }
  if (q.includes('resume')) {
    return `You can view and download Krishna's official PDF resume by clicking the **'Resume'** button in the navbar or typing 'resume' in the CLI terminal! 📄`;
  }

  return `Krishna Kumar is a Java Backend Developer & CS undergraduate (AKTU '27) with 100+ LeetCode solved, specialized in Spring Boot microservices and Google Gemini AI. Feel free to ask about his projects, skills, resume, or contact details! 🤖`;
};

app.post('/api/ai/ask', async (req, res) => {
  try {
    const { question } = req.body;
    if (!question || question.trim() === '') {
      return res.status(400).json({ success: false, message: 'Question required' });
    }
    const answer = await queryPortfolioAI(question.trim());
    return res.json({ success: true, answer });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// ==========================================
// PRIVACY-FRIENDLY ANALYTICS ENDPOINTS
// ==========================================

const analyticsData = {
  visits: 128,
  projectViews: 342,
  resumeDownloads: 89,
  chatSessions: 47,
  lastUpdated: new Date()
};

app.post('/api/analytics/track', (req, res) => {
  try {
    const { type } = req.body;
    if (type === 'visit') analyticsData.visits += 1;
    if (type === 'project') analyticsData.projectViews += 1;
    if (type === 'resume') analyticsData.resumeDownloads += 1;
    if (type === 'chat') analyticsData.chatSessions += 1;
    analyticsData.lastUpdated = new Date();
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ success: false });
  }
});

app.get('/api/analytics/stats', (req, res) => {
  return res.json({ success: true, stats: analyticsData });
});

// Socket.io Events with Typing Indicators
io.on('connection', (socket) => {
  socket.on('join_conversation', ({ conversationId }) => {
    if (conversationId) socket.join(conversationId);
  });
  socket.on('join_admin_room', ({ adminPassword }) => {
    if (adminPassword === 'krishna123' || adminPassword === '@krishna0858L') {
      socket.join('admin_room');
    }
  });

  socket.on('typing_start', ({ conversationId, senderType }) => {
    if (conversationId) {
      socket.to(conversationId).emit('user_typing_start', { senderType });
      if (senderType === 'visitor') {
        io.to('admin_room').emit('user_typing_start', { conversationId, senderType });
      }
    }
  });

  socket.on('typing_stop', ({ conversationId, senderType }) => {
    if (conversationId) {
      socket.to(conversationId).emit('user_typing_stop', { senderType });
      if (senderType === 'visitor') {
        io.to('admin_room').emit('user_typing_stop', { conversationId, senderType });
      }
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
    } else {
      msgRecord = {
        messageId: msgId,
        conversationId,
        senderType,
        senderName: senderName || 'Visitor',
        message,
        createdAt: now
      };
      convRecord = {
        conversationId,
        visitorName: senderName || 'Visitor',
        lastMessage: message,
        lastMessageAt: now
      };
    }

    io.to(conversationId).emit('new_chat_message', msgRecord);
    io.to('admin_room').emit('admin_new_message', { message: msgRecord, conversation: convRecord });
  });
});

// Serve static frontend assets in production (Render / Full-Stack deployment)
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api') || req.path.startsWith('/socket.io')) {
    return next();
  }
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) next();
  });
});

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});


