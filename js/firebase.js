
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBP4YnpQjbX7RpAhy44dFpvycX-HDzvjU8",
  authDomain: "sipamat-a3a22.firebaseapp.com",
  projectId: "sipamat-a3a22",
  storageBucket: "sipamat-a3a22.firebasestorage.app",
  messagingSenderId: "447093628273",
  appId: "1:447093628273:web:19897f2f3dab4548d6ead0"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
