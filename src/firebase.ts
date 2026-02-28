// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // <-- This imports the database tool

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCWj2YUU8LQi3ACTm4rx2Jv_ihF9dpohCY",
  authDomain: "xdinner-de6b4.firebaseapp.com",
  projectId: "xdinner-de6b4",
  storageBucket: "xdinner-de6b4.firebasestorage.app",
  messagingSenderId: "403565864127",
  appId: "1:403565864127:web:5144276746e8bceecc920a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export Auth (for your Admin Login)
export const auth = getAuth(app); 

// Initialize and export Firestore (for your MenuContext)
export const db = getFirestore(app); // <-- This is the missing 'db' your app is looking for!