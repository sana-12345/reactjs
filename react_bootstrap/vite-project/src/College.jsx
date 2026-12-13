import React from 'react'
import ClassComponent from './ClassComponent'

function College() {
  return (
    // <div style={{backgroundColor:'green' ,padding:'10px' ,margin:"10px",width:'50vw'}}>
     <div
      style={{
        backgroundColor: 'green',
        padding: '10px',
        width: '100%',
        boxSizing: 'border-box',
        margin: '10px'
      }}
    >   
    <h3>College Component</h3>
    <ClassComponent/>
    </div>
  )
}

export default College