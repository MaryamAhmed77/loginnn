import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
    GoogleAuthProvider,
    getAuth,
    signInWithPopup,
    FacebookAuthProvider
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyC_jcKFyg0eUUUsCGAodLEZ7rQSm2atSRg",
    authDomain: "log-in-79658.firebaseapp.com",
    projectId: "log-in-79658",
    storageBucket: "log-in-79658.firebasestorage.app",
    messagingSenderId: "17994028646",
    appId: "1:17994028646:web:a2a8a893de393260a73fa7",
    };

const app = initializeApp(firebaseConfig);
const facebookbtn = document.getElementById("facebookbtn")
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const googlebtn = document.getElementById("googlebtn");
    googlebtn.addEventListener("click", () =>{
        signInWithPopup(auth, provider)
        .then((result) => {
        const credential = GoogleAuthProvider.credentialFromResult(result);
        const token = credential?.accessToken;
        const user = result.user;
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            const email = error.customData.email;
            const credential = GoogleAuthProvider.credentialFromError(error);
            console.log("error" , errorCode , errorMessage);
        });
        
    })

    const provider02 = new FacebookAuthProvider();
    facebookbtn.addEventListener("click" , () =>{
        signInWithPopup(auth, provider02)
    .then((result) => {

        const user = result.user;
        const credential = FacebookAuthProvider.credentialFromResult(result);
        const accessToken = credential.accessToken;
    })
    .catch((error) => {

        const errorCode = error.code;
        const errorMessage = error.message;
        const email = error.customData.email;
        const credential = FacebookAuthProvider.credentialFromError(error);
        console.log("error" , errorCode , errorMessage);
    });
    })