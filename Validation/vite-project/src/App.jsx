// import { useState } from 'react'
// import './App.css'
// function App() {
//    const [name,setName]=useState('')
//    const [nameError,setnameError]=useState();

//     const [password,setPassword]=useState('')
//     const [passwordError,setpasswordError]=useState();

//    const handlename=(event)=>{
//     console.log(event.target.value);
//     if(event.target.value.length>5)
//     {
//       setnameError("Please enter valid username.only 5 characters allowed");
//     }
//     else{
//       setnameError('');
//     }
//    }

//       const handlepassword=(event)=>{
//     console.log(event.target.value);
//     let regex=/^[A-Z0-9]+$/i;

//     if(regex.test(event.target.value))
//     {
//       setpasswordError('');
//     }
//     else{
//       setpasswordError("Please enter valid password .only alphabet and character are allowed ");
//     }
//    }

//   return (
//     <>
//      <h1>Learn the validation part</h1>
//      <input type="text" className={nameError?'error':''} onChange={handlename}  placeholder='Enter name'/>
//      <span>{nameError && nameError}</span>
//      <br /><br />
//      <input type="text" className={passwordError?'error':''} onChange={handlepassword} placeholder='Enter password' />
//      <span>{passwordError && passwordError}</span>
//      <br /><br />
//      <button disabled={nameError || passwordError}>Login</button>
//     </>
//   )
// }

// export default App



// import React from 'react'
// import {useActionState} from 'react'
// function App() {
//   const handleLogin=(prevData,formData)=>{
//     let name=formData.get('name');
//     let password=formData.get('password');
//     let regex=/^[A-Z0-9]+$/i;
//     if(!name ||name.length>5)
//     {
//      return {error:"Name can not be empty and Name should not contain more than 5 character",name,password}
//     }
//     else if(!regex.test(password)) //test pass nhi hua means error
//     {
//        return {error:"Password should only contain number and characteres",name,password}
//     }
//     else {
//       return {message:'Login successfull',name,password}
//     }
//   }
//   const [data,action,pending]=useActionState(handleLogin)
//   return (
//     <div>
//       <h1>Validation with useActionState in React</h1>
//       {
//         data?.message && <span style={{color:'green'}}>{data?.message}</span>
//       }
//       {
//         data?.error && <span style={{color:'red'}}>{data?.error}</span>
//       }
//       <form action={action}>
//         <input type="text" name='name' defaultValue={data?.name} placeholder='Enter your name '/>
//         <br /><br />
//         <input type="text" name='password' defaultValue={data?.password}  placeholder='Enter user password'/>
//         <br /><br />
//         <button>Login</button>
//       </form>
//     </div>
//   )
// }

// export default App

// import React from 'react'
// import {useReducer} from 'react'
// function App() {
//   const emptyData={
//     name:"",
//     password:"",
//     email:"",
//     city:"",
//     address:""
//   }
//   const reducer=(data,action)=>{
//     return {...data,[action.type]:action.val}
//   }
//   const [state,dispatch]=useReducer(reducer,emptyData)
//   // useReducer ko chiz leta hai function and object
//   // function is reducer and object is emptyData 
//   return (
//     <div>
//       <h1>Use Reducer</h1>
//       <form action="">
//         <input type="text" onChange={(event)=>dispatch({val:event.target.value,type:"name"})} placeholder='Enter Name' />
//         <br /><br />
//         <input type="text" onChange={(event)=>dispatch({val:event.target.value,type:"password"})}  placeholder='Enter Password'/>
//         <br /><br />
//         <input type="text" onChange={(event)=>dispatch({val:event.target.value,type:"email"})} placeholder='Enter Email' />
//         <br /><br />
//         <input type="text" onChange={(event)=>dispatch({val:event.target.value,type:"city"})} placeholder='Enter city' />
//         <br /><br />
//         <input type="text" onChange={(event)=>dispatch({val:event.target.value,type:"address"})} placeholder='Enter address' />
//         <br /><br />
//         <button>Add Details </button>
//         <ul>
//           <li>Name:{state.name}</li>
//           <li>Password:{state.password}</li>
//           <li>Email:{state.email}</li>
//           <li>City:{state.city}</li>
//           <li>Address:{state.address}</li>
      
//         </ul>
//       </form>
//     </div>
//   )
// }

// export default App



// import React , {lazy,Suspense,useState} from 'react'
// const User=lazy(()=>import('./User'))


// function App() {
//   const [load,setLoad]=useState(false)
//   return (
//     <div>
//       <h1>Lazy Loading</h1>
//       {
//         load?<Suspense fallback={<h3>loading...</h3>} ><User/></Suspense>:null
//       }
//       <button onClick={()=>setLoad(true)}>Load User</button>
//     </div>
//   )
// }

// export default App



import React, { Suspense,use } from 'react'
const fetchData=()=>fetch("https://dummyjson.com/users").then((response)=>response.json());
const userResource=fetchData();
function App() {
  return (
    <div>
      <h1>Learn 'use' API</h1>
      <Suspense fallback={<p>loading...</p>}>
        <User userResource={userResource}/>
      </Suspense>
       
    </div>
  )
}
export default App

const User=({userResource})=>{
  const userData=use(userResource);
  return (
    <>
    <h1>User List </h1>
    {
      userData?.users.map((user,index)=>(
         <h2 key={index}>{user.firstName}</h2 >

      ))
    }
    </>
  )
}