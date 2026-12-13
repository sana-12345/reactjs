import React from 'react'
import { Link, useParams } from 'react-router'

function UserDetails() {
    const data =useParams();
    console.log(data);

  return (
    <div style={{padding:"10px"}}>
        <h1>UserDetails</h1>
        <Link to="/users">Back</Link>
        <h2>User id is :{data.id}</h2>

        
    </div>
  )
}

export default UserDetails