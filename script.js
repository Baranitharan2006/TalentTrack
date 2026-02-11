
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
  import { getDatabase,ref,set,get,child} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
  

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyBv5jRQtbsZTxvX6jZ_RGGlJBePMCdNwUA",
    authDomain: "careerbridge-2a39d.firebaseapp.com",
    projectId: "careerbridge-2a39d",
    storageBucket: "careerbridge-2a39d.firebasestorage.app",
    messagingSenderId: "117387557347",
    appId: "1:117387557347:web:f7384188842291ff81c8d6"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  //get ref to database services
  const db = getDatabase(app);

  document.getElementById("submit").addEventListener('click',function(e){

    set(ref(db, "user/" + document.getElementById("username").value), {
      username: document.getElementById("username").value,
      email: document.getElementById("email").value,
      PhoneNumber: document.getElementById("phone").value,
    });
  alert("Login Sucessfull !");

  })
