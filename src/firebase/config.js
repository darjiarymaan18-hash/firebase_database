import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";


const firebaseConfig = {
  apiKey: "AIzaSyDeb7chqQin88DqqNt5euzMSqjjAgqa2Lk",
  authDomain: "my-aw-bc272.firebaseapp.com",
  databaseURL: "https://my-aw-bc272-default-rtdb.firebaseio.com", 
  projectId: "my-aw-bc272",
  storageBucket: "my-aw-bc272.firebasestorage.app",
  messagingSenderId: "1063485321930",
  appId: "1:1063485321930:web:bd14b9921dc1ac6ed07a33",
  measurementId: "G-32HR45LS13"
};


const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);











