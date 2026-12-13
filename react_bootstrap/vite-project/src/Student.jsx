import React from 'react'
import Subject from './Subject'

function Student() {
  return (
     <div
      style={{
        backgroundColor: 'red',
        padding: '10px',
        width: '100%',
        boxSizing: 'border-box',
        margin: '10px'
      }}
    >  
        <h3>Student</h3>
        <Subject/>
    </div>
  )
}

export default Student