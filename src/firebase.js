// Firebase Web Configuration provided by User
const firebaseConfig = {
  apiKey: "AIzaSyA0XyMjU0ExR_VeWV_3RO2MwAfr_Mvpl-8",
  authDomain: "portfolio-eb316.firebaseapp.com",
  projectId: "portfolio-eb316",
  storageBucket: "portfolio-eb316.firebasestorage.app",
  messagingSenderId: "163636495299",
  appId: "1:163636495299:web:bea51a93ed03acd6ca3376",
  measurementId: "G-Q3YLEHTTDB"
};

// CDN Loader to bypass node_modules locking on Windows
const loadFirebaseSDK = () => {
  return new Promise((resolve, reject) => {
    if (window.firebase && window.firebase.auth) {
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp(firebaseConfig);
      }
      return resolve(window.firebase);
    }

    const s1 = document.createElement('script');
    s1.src = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js';
    s1.onload = () => {
      const s2 = document.createElement('script');
      s2.src = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js';
      s2.onload = () => {
        if (!window.firebase.apps.length) {
          window.firebase.initializeApp(firebaseConfig);
        }
        resolve(window.firebase);
      };
      s2.onerror = (err) => reject(new Error('Failed to load Firebase Auth SDK: ' + err));
      document.head.appendChild(s2);
    };
    s1.onerror = (err) => reject(new Error('Failed to load Firebase App SDK: ' + err));
    document.head.appendChild(s1);
  });
};

export const signInWithGoogleFirebase = async () => {
  try {
    const firebase = await loadFirebaseSDK();
    const provider = new firebase.auth.GoogleAuthProvider();
    const result = await firebase.auth().signInWithPopup(provider);
    const user = result.user;
    
    return {
      success: true,
      user: {
        uid: user.uid,
        name: user.displayName || 'Google User',
        email: user.email,
        photoURL: user.photoURL || '',
        provider: 'google'
      }
    };
  } catch (error) {
    console.error("Firebase Google Auth Error:", error);
    return {
      success: false,
      message: error.message || 'Google Sign-In popup closed or cancelled.'
    };
  }
};

export default firebaseConfig;
