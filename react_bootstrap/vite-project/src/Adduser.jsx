import React from 'react'

function Adduser({setUser}) {
  return (
    <div>
        <h1>Adduser</h1>
        <input type="text" placeholder='Enter the user name' onChange={(event)=>setUser(event.target.value)} />
        <hr />
    </div>
  )
}

export default Adduser