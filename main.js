import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBHKeswUBsSs1X9KmOE4QxHMfCKDdK9hXE",
  authDomain: "login-ccb2b.firebaseapp.com",
  projectId: "login-ccb2b",
  storageBucket: "login-ccb2b.firebasestorage.app",
  appId: "1:1045741151102:web:ed2c10a896d2046460c92f",
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const googlebtn = document.getElementById("googlebtn");
googlebtn.addEventListener("click", () => {
  signInWithPopup(auth, provider)
    .then((result) => {
      const credential = GoogleAuthProvider.credentialFromResult(result);
      const token = credential?.accessToken;
      const user = result.user;
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      const email = error.customData?.email;
      const credential = GoogleAuthProvider.credentialFromError(error);
      console.log("error", errorCode, errorMessage);
    });
});
