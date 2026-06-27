import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD36hvLvg45C8oadJL-nbST5iSY1aHC_xQ",
  authDomain: "abadi-cake.firebaseapp.com",
  projectId: "abadi-cake",
  storageBucket: "abadi-cake.firebasestorage.app",
  messagingSenderId: "784205493027",
  appId: "1:784205493027:web:495a0aef3029070c669296",
  measurementId: "G-Y3J3DQG5BK"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };