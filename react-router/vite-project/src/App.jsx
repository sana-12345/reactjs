// import Home from "./Home";
// import { Routes, Route, Link } from "react-router-dom";
// import About from "./About";
// import Info from "./Info";
// import Navbar from "./Navbar";
// import PageNotFound from "./PageNotFound";
// import College from "./College";
// import Student from "./Student";
// import Details from "./Details";
// import Department from "./Department";
// import Users from "./Users";
// import UserDetails from "./UserDetails";
// import List from "./List";
// import {useEffect,useState} from "react";

// function App() {
//   const [userData,setUserData]=useState([]);
//   useEffect(()=>{
//    getUserData();

//   },[])
//  async function getUserData(){
//     const url="https://dummyjson.com/users";
//     let response= await fetch(url);
//     response=await response.json();
//     setUserData(response.users);
//   }
//   console.log(userData);
//   return (
//     <>
//       <h1 style={{textAlign:"center", fontSize:"20px"}}>Fetch data from API </h1>
//     <ul className="userlist">
//       <li>First Name</li>
//       <li>Last Name</li>
//       <li>Age</li>
//     </ul>
//     <ul className="list">
//       {
//   userData &&   userData.map((user, index) => {
//   return  <ul className="api">
//       <li>{user.firstName}</li>
//       <li>{user.lastName}</li>
//       <li>{user.age}</li>
//     </ul>
//   })
//       }
//       </ul>
//     </>
//   );
// }
// export default App;




import React,{useEffect,useState} from 'react'
import './header.css'
function App() {
  const [userData,setUserData]=useState([])
  useEffect(()=>{
    getUserData();
  })
  const getUserData=async()=>{
    const url="http://localhost:3000/users";
    let response= await fetch(url);
    response=await response.json();
    console.log(response);
    setUserData(response);
  }
  return (
    <div>
      <h1 style={{textAlign:"center", fontSize:"20px"}}>API fetch the data</h1>
      {
        userData && userData.map((user)=>(
         <ul className='userlist'>
          <li>{user.name}</li>
          <li>{user.age}</li>
          <li>{user.email}</li>
         </ul>
        ))
      }
    </div>
  )
}
export default App
