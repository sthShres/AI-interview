
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: "AIzaSyD-dBW4kQ2rv0HW59G9mTXdFcVwpkYrmEA",
  authDomain: "projectinterview-492e5.firebaseapp.com",
  projectId: "projectinterview-492e5",
  storageBucket: "projectinterview-492e5.firebasestorage.app",
  messagingSenderId: "253403943779",
  appId: "1:253403943779:web:8c41f7f49bd43bf304b956"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}