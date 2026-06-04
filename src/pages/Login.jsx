import React, { useState } from 'react'
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { Link,  useNavigate } from 'react-router-dom';


const Login = () => {


const auth = getAuth();
 const navigate = useNavigate();

const login = async(e)=>{
  e.preventDefault();
  try{
const logfire = await signInWithEmailAndPassword(auth, email, password)
console.log(logfire)
    alert("Login Successfully")
navigate("/Dashboard")
  }catch(error){
console.log(error)
  }
}

    const [email,setemail]=useState("")
const [password,setPassword]=useState("")
  return (
    <div className='container'>
              <form action="" className='container-signup' onSubmit={login}>
        <h1>Login</h1>
<label htmlFor="">Email <br />
    <input type="email" placeholder='enter the Email' value={email} onChange={(e)=>setemail(e.target.value)}/>
</label>
<label htmlFor="">Password <br />
    <input type="text" placeholder='enter the password' value={password} onChange={(e)=>{setPassword(e.target.value)}}/>
</label>
<Link to="/Signup">Create a Account</Link>
<button type='submit' className='btn'>Submit</button>
</form>
    </div>
  )
}

export default Login
