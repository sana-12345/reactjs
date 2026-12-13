// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'
// import Button from 'react-bootstrap/Button';
// import { Alert,Navbar, Container,Nav,NavDropdown } from 'react-bootstrap'
// function App() {
  

//   return (
//     <>
//     <Navbar expand="lg" className="bg-body-tertiary">
//       <Container>
//         <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
//         <Navbar.Toggle aria-controls="basic-navbar-nav" />
//         <Navbar.Collapse id="basic-navbar-nav">
//           <Nav className="me-auto">
//             <Nav.Link href="#home">Home</Nav.Link>
//             <Nav.Link href="#link">Link</Nav.Link>
//             <NavDropdown title="Dropdown" id="basic-nav-dropdown">
//               <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
//               <NavDropdown.Item href="#action/3.2">
//                 Another action
//               </NavDropdown.Item>
//               <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
//               <NavDropdown.Divider />
//               <NavDropdown.Item href="#action/3.4">
//                 Separated link
//               </NavDropdown.Item>
//             </NavDropdown>
//           </Nav>
//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//     <h1>Bootstrap in react </h1>
//     <Button onClick={()=>alert("bootstrap button is clicked ")}>OK </Button>
//     <button onClick={()=>alert("simple button is clicked ")} >Click me </button>
//     <Alert variant='success'> okay i am </Alert>
//     <Button variant='danger'>Sana</Button>
//     <Button variant='success'>Sana</Button>
//     <Button variant='warning'>Sana</Button>
//     </>
//   )
// }

// export default App




// import React from 'react'
// import { useRef } from 'react'
// function App() {
//   const inputref=useRef(null);
//   const h1ref=useRef(null);
//   const inputhandle=()=>{
//    inputref.current.focus();
//    inputref.current.style.color='red';   
//    inputref.current.placeholder='Sana';   
//   }
//   const togglehandler=()=>{
//     if(inputref.current.style.display!='none')
//     {
//       inputref.current.style.display='none';
//     }
//     else{
//       inputref.current.style.display='inline';
//     }
//   }
//   const handleheading=()=>{
//     h1ref.current.style.color="green"
//   }
//   return (
//    <div>
//    <h1>useRef</h1>
//    <button onClick={togglehandler}>Toggle</button>
//    <input type="text" ref={inputref} placeholder='Enter the name' />
//    <button onClick={inputhandle}>Focus on the input field</button>
//    <h1 ref={h1ref}>Sana</h1>
//    <button onClick={handleheading}>Handle heading color</button>
//    </div>
//   )
// }
// export default App



// import React, { useRef } from 'react'

// function App() {
//    const handlechanges=(event)=>{
//     event.preventDefault();
//     const user=document.getElementById("name").value;
//     const password =document.getElementById("password").value;
//     console.log(user);
//     console.log(password);
//    }
//    const userRef=useRef();
//    const passwordRef=useRef();

//    const handlechangesRef=(event)=>{
//     event.preventDefault();
//     const user =userRef.current.value;
//     const password=passwordRef.current.value;
//     console.log(user,password);
    
//    }
//   return (
//     <div>
//       <h1> Uncontrolled Components in React </h1>
//      <form action="" method='post' onSubmit={handlechanges}>
      
//    <input type="text" placeholder='Enter your name' id='name' />
//    <br /><br />
//    <input type="password" placeholder='Enter your password' id='password' />
//    <br /> <br />
//    <button>Submit</button>


//      </form>
   
//   <hr /> <hr />

//      <h1> Uncontrolled Components in React with useRef </h1>
     
//      <form action="" method='post' onSubmit={handlechangesRef}>
//      <input type="text" placeholder='Enter your name' ref={userRef} id='name' />
//      <br /><br />
//      <input type="password" placeholder='Enter your password' ref={passwordRef} id='password' />
//      <br /> <br />
//      <button>Submit with useRef</button>
//      </form>


//     </div>
//   )
// }

// export default App



// import React from 'react'
// import User from './User'

// function App() {
//   const displayname=(name)=>{
//     alert(name)
//   }
//   return (
//     <div>
//       <h1>Call Parent Component Function from child component</h1>


//       <User displayname={displayname} name="sana"/>
//       <User displayname={displayname} name="neha"/>
//       <User displayname={displayname} name="sanu"/>
//       <User displayname={displayname} name="arif"/>


//     </div>
//   )
// }

// export default App




// import React, { useRef } from 'react'
// import User from './User';

// function App() {
//    const inputref=useRef(null);
//    const handlechanges=()=>{
//     inputref.current.value=100;
//     inputref.current.focus();
//     inputref.current.style.color="red";
//   }
//   return (
//     <div>
//     <User  ref={inputref}/>
//     <button onClick={handlechanges}>Click me </button>

//     </div>
//   )
// }

// export default App


// import React from 'react'
// import {useFormStatus} from 'react-dom'
// function App() {
//   const handlechanges= async()=>{
//    await new Promise(res=>setTimeout(res,2000))
//    console.log("submit");

//   }
//   function UserForm(){
//     const {pending}=useFormStatus();
//     console.log(pending );
//     return (
//       <div>
//         <input type="text"  placeholder='Enter your name '/>
//       <br /> <br />
//       <input type="text"  placeholder='Enter your password '/>
//       <br /> <br /> 
//       <button disabled={pending}>Submit </button>
//       </div>
//     )
//   }
//   return (
//     <div>
//       <h1> useFormStatus in react </h1>
//     <form action={handlechanges}>
//     <UserForm/>
//     </form>



//     </div>
//   )
// }

// export default App


// import React,{useState, useTransition} from 'react'

// function App() {
//   const [pending,startTransition]=useTransition(false)
//   const handlechanges=()=>{
//    startTransition(async()=>{
//     await new Promise(res=>setTimeout(res,2000))
//    })
//   }
//   return (
//     <div>
//     <h1>useTransition in the react 19 </h1>
//     {
//       pending?
//     <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Loading_icon.gif/330px-Loading_icon.gif?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail" alt="" />
//     :null
//     }
//     <button disabled={pending} onClick={handlechanges}>Click me </button>

//     </div>
//   )
// }

// export default App


// import React from 'react'
// function App() {
//   return (
//     <div>
//      <h1>Keeping the component pure</h1>
//      <Counter count={0}/>
//      <Counter count={1}/>
//      <Counter count={2}/>
//      <Counter count={3}/>

//     </div>
//   )
// }
// const Counter=({count})=>{
//     return(
//       <h1>Counter {count}</h1>
//     )
// }
// export default App



// import React, { useState } from 'react'

// function App() {
//   const [user,setUser]=useState('')
//   const [users,setUsers]=useState([])
//   const handleusers=()=>{
//     setUsers([...users,user])
//   }
//   const total=users.length;
//   const last=users[users.length-1]
//   const unique=[...new Set(users)].length
//   return (
//     <div>
//       <h2>Total User:{total}</h2>
//       <h2>Last user:{last}</h2>
//       <h2>Unique User:{unique}</h2>

//       <input type="text" onChange={(event)=>setUser(event.target.value)} placeholder='Enter your name' />

//       <button onClick={handleusers}>Add</button>
//       {
//       users.map((items,index)=>{
//        return <h4 key={index}>{items}</h4>
//       })
//       }
//     </div>
//   )
// }

// export default App


// import React, { useState } from 'react'
// import Adduser from './Adduser'
// import Displayuser from './Displayuser'

// function App() {
//   const [user,setUser]=useState('')
//   return (
//     <div>
//       <Adduser setUser={setUser}/>
//       <Displayuser user={user}/>
//     </div>
//   )
// }

// export default App


// import React, { useState } from 'react'

// function App() {
//   const [name,setName]=useState('sana')
//   const handlename=()=>{
//     setName("Shahid Alam ")
//   }
//   return (
//     <div>
//       <h1>Updating object in State</h1>
//       <h2>{name}</h2>
//       <button onClick={handlename}>Click me </button>
//     </div>
//   )
// }
// export default App


// import React, { useState } from 'react'

// function App() {
//   const [data,setData]=useState({
//     name:"sana",
//     address:{
//       city:"delhi",
//       country:"india"
//     }
//   })
//   const handlechanges=(val)=>{
//       data.name=val;
//       setData({...data})
//   }
//   const handlecity=(city)=>{
//     data.address.city=city;
//     setData({...data,address:{...data.address,city}})
//   }
//   return (
//     <div>
//      <h1>Storing object and updating in the object value in the state</h1>
//      <input type="text"  placeholder='Enter your name' onChange={(event)=>handlechanges(event.target.value)}/>
//      <input type="text" placeholder='Enter the city' onChange={(event)=>handlecity(event.target.value)} />
//      <h2>Name    :   {data.name}</h2>
//      <h2>City    :   {data.address.city}</h2>
//      <h2>Country :   {data.address.country}</h2>

//     </div>
//   )
// }

// export default App

// import React, { useState } from 'react'

// function App() {
//   const [data,setData]=useState(
//     ["sana","sanu","neha","arif"]
//   )
//   const [dataDetails,setdataDetails]=useState([
//     {name:'sana',age:'29'},
//     {name:'sanu',age:'30'},
//     {name:'arif',age:'56'},
//     {name:'neha',age:'76'}
//   ])
//   const handlechange=(name)=>{
//     data[data.length-1]=name;
//     setData([...data])   // new copy of data to likha padega else it will give error
//   }
//   const handleage=(age)=>{
//     dataDetails[dataDetails.length-1].age=age
//     setdataDetails([...dataDetails])
//   }
//   return (
//     <div>
//     <h1>Displaying the array element</h1>
//      <input type="text" placeholder='Enter the name' onChange={(e)=>handlechange(e.target.value)} />
//      {
//       data.map((item,index)=>{
//        return  <h3 key={index}>{item}</h3>
//       })
//      }

//      <hr />
//      <input type="text" placeholder='Enter last user age' onChange={(e)=>handleage(e.target.value)}/>
//      {
//       dataDetails.map((items,index)=>{
//       return  <h4 key={index}>{items.name},{items.age}</h4>
//       })
//      }
//     </div>
//   )
// }

// export default App


// import React, { useActionState } from 'react'

// function App() {
//   const handleSubmit=async(previousData,formData)=>{
//     let name=formData.get('name')
//     let password=formData.get('password')
//     await new Promise(res=>setTimeout(res,2000));
//     console.log("handleSubmit called" ,name,password);
//     if(name && password)
//     {
//       return {message:"Data Submitted",name,password  }
//     }
//     else{
//       return { errro:"Failed to submit .Enter the data",name,password }
//     }
//   }
//   const [data,action,pending]=useActionState(handleSubmit,undefined)
//   return (
//     <div>
//       <h1>useActionState Hook in React.js</h1>
//       <form action={action}>
//         <input type="text" placeholder='Enter your name' name='name' />
//         <br /> <br />
//         <input type="password" placeholder='Enter your password' name='password' />
//         <br /> <br />
//         <button>Click me </button>

//       </form>
//       {
//         data?.errro && <span style={{color:'red'}}>{data?.errro}</span>
//       }
//       {
//         data?.message && <span style={{color:'green'}}>{data?.message}</span>
//       }
//       <h3>{data?.name}</h3>
//       <h3>{data?.password}</h3>
//     </div>
//   )

// }
// export default App


// import React, { useId } from 'react'
// function App() {
//   return(
//     <>
//   <UserForm/>
//   <UserForm/>
//   <UserForm/>
//     </>
//   )
// }
// function UserForm(){
//   const name=useId();
//   const skills=useId();
//   const terms=useId();
//   const password=useId();
//   return (
//     <div>
//       <h1>useId hook in the react.js</h1>
//       <form action="">
//         <label htmlFor={name}>Enter your name:</label>
//         <input type="text" placeholder='Enter your name ' id='name' />
//          <br /><br />
//         <label htmlFor={password}>Enter your password:</label>
//         <input type="password" placeholder='Enter your password ' id='password' />
//          <br /> <br />
//         <label htmlFor={skills}>Enter your skills:</label>
//         <input type="skills" placeholder='Enter your skills ' id='skills' />
//          <br /><br />
//         <label htmlFor={terms}>Enter your terms:</label>
//         <input type="terms" placeholder='Enter your terms ' id='terms' />

//       </form>
//     </div>
//   )
// }
// export default App




// import React, { Fragment } from 'react'

// function App() {
//   return (
//     <>
//       <User/>
//       <User/>
//       <User/>
//     </>
//   )
// }
// function User() {
//   return (
//     <>
//        <h1>Fragment in react js</h1>
//       <h1>Fragment in react js</h1>
//     </>
//   )
// }
// export default App


// import React from 'react'
// import useToggle from './useToggle'
// function App() {
//   const [value,toggleValue]=useToggle(true)
//   return (
//     <div>
//       <button onClick={toggleValue}>Toggle Heading</button>
//       <button onClick={()=>toggleValue(false)}>Hide Heading</button>
//       <button onClick={()=>toggleValue(true)} >Show Heading</button>
//       {
//      value? <h1>Custom hook in react js </h1>:null
// }

//     </div>
//   )
// }

// export default App



import React, { useState } from 'react'
import College from './College'
import { SubjectContext } from './ContextData'

function App() {
  const [subject,setSubject]=useState('')
  return (
    // <div style={{backgroundColor:'yellow' ,padding:'10px',width:'100%' ,margin:"10px",boxSizing:"border-box"}}>
     <div
      style={{
        backgroundColor: 'yellow',
        padding: '10px',
        width: '24%',
        boxSizing: 'border-box',
        margin: '10px'
      }}
    >
   <SubjectContext.Provider value={subject}>
    <select name='Subject' value={subject} onChange={(event)=>setSubject(event.target.value)}>
      <option value=''>Select the option</option>
      <option value="Maths">Maths</option>
      <option value="Science">Science</option>
      <option value="English">English</option>
      <option value="English">English</option>
    </select>
     <h3>App Component</h3>
     <button onClick={()=>setSubject('')}>Clear</button>
      <College/>
   </SubjectContext.Provider>
    </div>
  )
}

export default App