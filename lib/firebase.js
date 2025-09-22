
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";



const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: "reactchat-5fc04.firebaseapp.com",
  projectId: "reactchat-5fc04",
  storageBucket: "reactchat-5fc04.firebasestorage.app",
  messagingSenderId: "813156004688",
  appId: "1:813156004688:web:29a4a4a9954600e43b3255"
};


const app = initializeApp(firebaseConfig); 

export const auth = getAuth()
export const db = getFirestore()
export const storage = getStorage()