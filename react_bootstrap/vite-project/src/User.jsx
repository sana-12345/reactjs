import React from 'react'

const User = (props) => {
  return (
    <div>
        <input type="text" ref={props.ref} />
    </div>
  )
}

export default User