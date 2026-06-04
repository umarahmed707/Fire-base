import React, { useState } from 'react'
import { getAuth, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
    const auth = getAuth();
const navigate = useNavigate()

    const register= async(e)=>{
        e.preventDefault();
  try {
    const fire = await createUserWithEmailAndPassword(auth, email, password)
    console.log("fire",fire)
    alert("Signup Successfully")
  navigate("/login")
    updateProfile(auth.currentUser, {
  displayName: "Name"
}).then(() => {
  // Profile updated!
  // ...
}).catch((error) => {
  // An error occurred
  // ...
});

  } catch (error) {
    console.log("err" ,error)
  }
    }
    const [Name,setName]=useState("")
const [email,setemail]=useState("")
const [password,setPassword]=useState("")
  return (
    <div className='container'>
        <form action="" className="container-signup" onSubmit={register} >
        <h1>Sign up</h1>
        <label htmlFor="">FullName <br />
          <input type="text" placeholder='Enter the Name'  value={Name} onChange={(e)=>setName(e.target.value)}/>
        </label>
<label htmlFor="">Email <br />
    <input type="email" placeholder='enter the Email' value={email} onChange={(e)=>setemail(e.target.value)}/>
</label>
<label htmlFor="">Password <br />
    <input type="text" placeholder='enter the password' value={password} onChange={(e)=>{setPassword(e.target.value)}}/>
</label>
<Link to="/Login">Already Have an Account </Link>
<button type='submit' className='btn'>Submit</button>
</form>
    </div>
  )
}

export default Signup