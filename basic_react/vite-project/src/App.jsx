import { useState } from 'react'
// import Card from './Card'

function App() {
  let [count,setcount]=useState(0);
 
  function incrementchanges(){
    if(count<0)
    {
      count=0;
      setcount(count+1);
   
    }
    else if(count==5)
    {
      return;
    }
    else{

      setcount(count+1);
    }


  }
  function decrementchanges(){
    count=count-1;
    if(count<0)
    {
      return;
    }
    else{

      setcount(count);
    }
  }
  return (
    <>
    <h1>This is the counter app</h1>
    <h2> The value of the counter is {count}</h2>
    <button onClick={incrementchanges}>Increment</button>
    <button onClick={decrementchanges}>Decrement</button>

    </>
  )
}

export default App



