import React, { useContext } from 'react'
import { SubjectContext } from './ContextData'

function Subject() {
    const subject=useContext(SubjectContext)
  return (
    <div
      style={{
        backgroundColor: 'orange',
        padding: '10px',
        width: '100%',
        boxSizing: 'border-box',
        margin: '10px'
      }}
    > 
        <h3>Subject is :{subject}</h3>
    </div>
  )
}

export default Subject