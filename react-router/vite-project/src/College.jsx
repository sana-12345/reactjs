import React from 'react'
import {Routes,Route, Link,NavLink, Outlet} from 'react-router-dom';
import Student from './Student';
import Department from './Department';
import './header.css'


function College() {
  return (
    <div style={{textAlign:"center"}}>
        <h1>College Details </h1>
        <h2><Link to='/'>Go to Home page</Link></h2>
        <NavLink className="college" to="student">Student</NavLink>
        <NavLink className="college" to="department">Department</NavLink>
        <NavLink className="college" to="details">Details</NavLink>
        <Outlet/>
        
    </div>
  )
}

export default College