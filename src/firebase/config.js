import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAZV_ZSzHzB2TYHF9K5ONDbGMU-yu-ou48",
  authDomain: "diaspora-connect-youth.firebaseapp.com",
  projectId: "diaspora-connect-youth",
  storageBucket: "diaspora-connect-youth.firebasestorage.app",
  messagingSenderId: "730341572083",
  appId: "1:730341572083:web:7bf9f76b57cff3aa60a686"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
