
import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { initializeApp } from "firebase/app";

function App() {
const firebaseConfig = {
  apiKey: "AIzaSyAvCFx0e3XA80CyIUhXFfcJVR49BXMQXwY",
  authDomain: "authuntication-app-7baf4.firebaseapp.com",
  projectId: "authuntication-app-7baf4",
  storageBucket: "authuntication-app-7baf4.firebasestorage.app",
  messagingSenderId: "434292802874",
  appId: "1:434292802874:web:433b3e7bb75c4f1b957c03"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

useEffect(()=>{
  onAuthStateChanged(auth, (user) => {
  if (user) {
    setinuser(true)
  console.log("User login" ,user)
    // ...
  } else {
    setinuser(false)
    // User is signed out
    console.log("user logout" ,user)
    // ...
  }
});
},[])

const [inuser,setinuser]=useState(null)
  return (
    <div>
{inuser == null ?(
  <div>Loading......</div>
): inuser?(
<Routes>
  <Route path='/' element={<Dashboard/>}/>
  <Route path='*' element={<Navigate to={"/"}/>}/>
</Routes>
):(
  <Routes>
        
        <Route path='/' element={<Login/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='*' element={<Navigate to={"/login"}/>}/>
      </Routes>
)}

    
     
    </div>
  );
}

export default App;
