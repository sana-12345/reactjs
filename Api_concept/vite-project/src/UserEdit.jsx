import React,{useEffect,useState} from 'react'
import {useParams} from 'react-router'
import {useNavigate} from 'react-router'
function UserEdit() {
    const {id}=useParams();
    const navigate=useNavigate();
    const [name,setName]=useState('');
    const [age,setAge]=useState();
    const [email,setEmail]=useState("");
    const url="http://localhost:3000/users/"+id;
    useEffect(()=>{
     getUserData();
    },[])
    const getUserData=async()=>{
     let response=await fetch(url);
     response=await response.json();
      setName(response.name);
      setAge(response.age);
      setEmail(response.email);
    }
    const updateUserData=async()=>{
        let response = await fetch(url,{
            method:'Put',
            body:JSON.stringify({name,age,email})
        });
        response =await response.json();
        if(response)
        {
            alert("User data is updated ");
           navigate("/");
        }
    }
  return (
    <div style={{textAlign:"center"}}>
        <h1>useNavigate</h1>
        <input type="text" value={name} onChange={(event)=>setName(event.target.value)} placeholder='Enter you name' />
        <br /><br />
        <input type="number" value={age} onChange={(event)=>setAge(event.target.value)} placeholder='Enter you Age' />
        <br /><br />
        <input type="email" value={email} onChange={(event)=>setEmail(event.target.value)} placeholder='Enter your Email' />
        <br /><br />
        <button onClick={updateUserData}>Update Data</button>
    </div>
  )

}

export default UserEdit