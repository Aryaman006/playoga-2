import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getAnalytics, isSupported } from 'firebase/analytics';

// Firebase configuration with publishable keys
// These are safe to expose in client-side code
const firebaseConfig = {
  apiKey: "AIzaSyDUQky8tSkW1uDd52WP9N8Huu_efj8QAfI",
  authDomain: "playoga.firebaseapp.com",
  projectId: "playoga",
  storageBucket: "playoga.firebasestorage.app",
  messagingSenderId: "290353261778",
  appId: "1:290353261778:web:556b08d50b7fd5a43a110b",
  measurementId: "G-E4MCKXK52C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
export const auth = getAuth(app);

// Initialize Analytics only if supported (not in all environments)
let analytics = null;
isSupported().then((supported) => {
  if (supported) {
    analytics = getAnalytics(app);
  }
});

export { analytics };
