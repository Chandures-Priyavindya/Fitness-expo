import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBymxVH0DcubdPHuwn6bHmcCNtrdAB8qp8",
  authDomain: "fitness-and-health-guru.firebaseapp.com",
  projectId: "fitness-and-health-guru",
  storageBucket: "fitness-and-health-guru.appspot.com",
  messagingSenderId: "180144100270",
  appId: "1:180144100270:web:ffd49eaf780ad9c6bc2e3f",
  measurementId: "G-2RJN38LLHL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore
export const db = getFirestore(app);
