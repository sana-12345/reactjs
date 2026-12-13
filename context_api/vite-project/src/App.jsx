import { useState } from 'react'
import './App.css'
import UserContextProvider from './context/UserContextProvider'
import UserContext from './context/Usercontext'
import Login from './components/Login'
import Profile from './components/Profile'
function App() {
 
  return (
    <UserContextProvider>
     <h1>This is the context api project that we are doing</h1>  
     <Login/>
     <Profile/>
    </UserContextProvider>
  )
}

export default App
