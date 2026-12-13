import React from 'react'
import {useState} from 'react'
function UserAdd() {
    const [name,setName]=useState('')
    const [age,setAge]=useState('')
    const [email,setEmail]=useState('')
    const addUser=async()=>{
        console.log(name,age,email);
        const url="http://localhost:3000/users";
        let response= await fetch(url,{
            method:'Post',
            body:JSON.stringify({name,age,email})
        });
        response= await response.json();
        if(response)
        {
            alert("New User Added");
        }
       
    }
  return (
    <div style={{textAlign:"center"}}>
        <h1>UserAdd</h1>
        <input type="text" placeholder='Enter your name' onChange={(event)=>setName(event.target.value)} />
        <br /><br />
        <input type="number" placeholder='Enter your age' onChange={(event)=>setAge(event.target.value)} />
        <br /><br />
        <input type="email" placeholder='Enter your email' onChange={(event)=>setEmail(event.target.value)} />
        <br /><br />
        <button onClick={addUser}>Submit</button>
    </div>
  )
}

export default UserAdd