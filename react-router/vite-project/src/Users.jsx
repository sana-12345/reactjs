import React from 'react'
import { Link } from 'react-router'

function Users() {
    const userData=[
        {id:1,name:"sana"},
        {id:2,name:"neha"},
        {id:3,name:"arif"},
        {id:4,name:"sanu"},
        
    ]
    return (
    <div style={{padding:"10px"}}>
        <h1>Users Page with ID</h1>
        {
            userData.map((items)=>{
           return <h4><Link to={"/users/"+items.id}>{items.name}</Link></h4>
            })
        }

         <h1>Users Page with NAME</h1>
        {
            userData.map((items)=>{
           return <h4><Link to={"/users/"+items.id+"/"+items.name}>{items.name}</Link></h4>
            })
        }
    </div>
  )
}

export default Users