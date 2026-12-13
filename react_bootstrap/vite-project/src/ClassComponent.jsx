import React from 'react'
import Student from './Student'

function ClassComponent() {
  return (
     <div
      style={{
        backgroundColor: 'blue',
        padding: '10px',
        width: '100%',
        boxSizing: 'border-box',
        margin: '10px'
      }}
    >  
        <h3>ClassComponent</h3>
        <Student/>
    </div>
  )
}

export default ClassComponent