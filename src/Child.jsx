import React from 'react'
const Child = (props) => {
  return (
    <div>
        <h2>Hello,{props.name}!</h2>
        <p>you are {props.age} years old.</p>
      </div>
  )
}

export default Child
