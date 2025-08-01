import { initializeApp, getApp, getApps } from 'firebase/app';

const firebaseConfig = {
  projectId: "cricketlineup-i0r17",
  appId: "1:390431321427:web:c55ed0d2104c07859445a6",
  storageBucket: "cricketlineup-i0r17.firebasestorage.app",
  apiKey: "AIzaSyDcRFXYoqmSnjpwVQJvhavnncVj-RIDtPo",
  authDomain: "cricketlineup-i0r17.firebaseapp.com",
  messagingSenderId: "390431321427"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export { app };
