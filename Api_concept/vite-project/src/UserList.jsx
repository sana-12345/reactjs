import React,{useEffect,useState} from 'react'
import {useNavigate} from 'react-router'
import './header.css'
function UserList() {
   const [userData,setUserData]=useState([])
  const [loading,setLoading]=useState(false)
  const url="http://localhost:3000/users";
  const navigate=useNavigate();
  useEffect(()=>{
    setLoading(true)
    getUserData();
  },[])
  const getUserData=async()=>{
    let response= await fetch(url);
    response=await response.json();
    console.log(response);
    setUserData(response);
    setLoading(false);
  }
  const deleteUser=async(id)=>{
   let response = await fetch(url +"/"+id,{
    method:'delete'
   });
     response=await response.json();
     if(response)
     {
        alert("Record will be deleted")
        getUserData();
     }

  }
  const editUser=async(id)=>{
    navigate('/edit/'+id);
  }
  return (
    <div>
     <ul className='userlist1'>
        <li>Name</li>
        <li>Age</li>
        <li>Email</li>
        <li>Action</li>
     </ul>
      {
        !loading?
        userData && userData.map((user)=>(
         <ul className='userlist'>
          <li>{user.name}</li>
          <li>{user.age}</li>
          <li>{user.email}</li>
          <li><button onClick={()=>deleteUser(user.id)}>Delete</button>
          <button onClick={()=>editUser(user.id)}>Edit</button>
          </li>
         </ul>
        ))
        :
        <h1>Data is loading ...</h1>
      }
    </div>
  )
}
export default UserList