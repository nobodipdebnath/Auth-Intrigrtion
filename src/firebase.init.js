// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDmpyJER9P_ugAuxxAPvJ2xIJ0SEt3fbWk",
  authDomain: "auth-integration-f9161.firebaseapp.com",
  projectId: "auth-integration-f9161",
  storageBucket: "auth-integration-f9161.firebasestorage.app",
  messagingSenderId: "327932152788",
  appId: "1:327932152788:web:e6636f79e7fb7729966441"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);