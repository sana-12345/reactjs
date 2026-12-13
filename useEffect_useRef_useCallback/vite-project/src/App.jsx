import { useState,useCallback,useEffect,useRef } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'



function App() {
  const [length, setLength] = useState(8)
  const [number, setNumber] = useState(false)
  const [characters, setCharacters] = useState(false)
  const [password,setPassword] = useState("")


  const passwordref=useRef(null);
  const copypassword=useCallback(()=>{
    passwordref.current?.select();
  window.navigator.clipboard.writeText(password)
  },[password])

   const generatepassword=useCallback(()=>{
   let pass="";
   let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
   if(number)
   {
    str+="0123456789"
   }
   if(characters)
   {
    str+="`!@#$%^&*()_+{}[]~="
   }
   for (let i = 0; i <length; i++) {
    let char=Math.floor(Math.random()*str.length+1)
    pass+=str[char];
   }
   setPassword(pass);
   },[length,number,characters,setPassword])
 
   useEffect(()=>{
    generatepassword();
   },[length,number,characters,setPassword]) 

  return (
    <>
    <div className='w-full max-w-md mx-auto rounded-lg px-4 my-2   text-orange-500 bg-gray-800'>
     <h1 className='text-white text-center mx-3 px-5 py-2'>
      Password Generator
     </h1>
     <div className='flex rounded-lg overflow-hidden 
     '>
      <input
       type='text'
       value={password}
       className='outline-none w-full py-1 px-1 bg-white'
       placeholder='Password'
       readOnly
       ref={passwordref}
      
      />
      <button onClick={copypassword} className='bg-blue-700'>Copy</button>

     </div>
     <div className='flex text-sm gap-x-2 py-2' >
      <div className='flex items-center gap-x-1'>
        <input
        type='range'
        min={8}
        max={100}
        value={length}
        className='cursor-pointer'
        onChange={(e)=>setLength(e.target.value)}
        />
        <label>Length :{length}</label>
      </div>
      <div className='flex items-centergap-x-1'>
        <input
          type='checkbox'
          defaultChecked={number}
          id='numberinput'
          onChange={()=>{
            setNumber((number)=>!number)
          }}
        
        />
        <label >Numbers</label>

      </div>
          <div className='flex items-centergap-x-1'>
        <input
          type='checkbox'
          defaultChecked={characters}
          id='charinput'
          onChange={()=>{
            setCharacters((characters)=>!characters)
          }}
        
        />
        <label >Characteres</label>

      </div>

     </div>
     
      </div> 
     
    </>
  )
}

export default App
