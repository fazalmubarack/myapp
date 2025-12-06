import React, { useState } from 'react'

const Textchange = () => {
    const [text,setText]=useState("Welcome to React!")
  return (
    <div>
      <h1>{text}</h1>
      <button onClick={()=>{setText("You clicked the button")}}>click me</button>
    </div>
  )
}

export default Textchange
