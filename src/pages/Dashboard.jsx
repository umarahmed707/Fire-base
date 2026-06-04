// import React from 'react'
//     import { getAuth, deleteUser } from "firebase/auth";
// import { useNavigate } from 'react-router-dom';


// const Dashboard = () => {

// const auth = getAuth();
// const user = auth.currentUser;
// const navigate = useNavigate()

// const logout = async()=>{
//  await deleteUser(user).then(() => {
//   console.log(user)
// navigate("/login")
// }).catch((error) => {
// console.log(error)
// });   
// }

//   return (
//     <div>Dashboard
//         <button onClick={logout}>Log Out</button>
//     </div>
//   )
// }

// export default Dashboard
import React from 'react'
import { getAuth, signOut } from "firebase/auth";
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const auth = getAuth();
  const navigate = useNavigate();

  const logout = async () => {
    try {
      await signOut(auth);
      console.log("User Logged Out");
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      Dashboard
      <button onClick={logout}>Log Out</button>
    </div>
  );
};

export default Dashboard;