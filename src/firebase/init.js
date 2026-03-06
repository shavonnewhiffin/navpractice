// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC1LvlMf27LUfx0R9TBpW0C0ez3t0s-kIM",
  authDomain: "navpractice-15594.firebaseapp.com",
  projectId: "navpractice-15594",
  storageBucket: "navpractice-15594.firebasestorage.app",
  messagingSenderId: "169518697800",
  appId: "1:169518697800:web:af17931ea7e851efecb77d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth();