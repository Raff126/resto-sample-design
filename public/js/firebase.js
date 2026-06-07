import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyCWFHHoYvVu4XdkgVx6J1SqD5Gcg8CGgpA",
  authDomain: "sample-of-my-resto-design.firebaseapp.com",
  projectId: "sample-of-my-resto-design",
  storageBucket: "sample-of-my-resto-design.firebasestorage.app",
  messagingSenderId: "881440572045",
  appId: "1:881440572045:web:31daddd9e3b29d0d6ed8c4",
  measurementId: "G-0K4ZGZYPNQ"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
