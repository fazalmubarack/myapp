import React, { useState } from 'react'

const Name = () => {
    const [name,setName]=useState("megha")
    const [last,setLast]=useState("")
function change(){
    setLast("prakash")
}
  return (
    <div>
      <span>{name} {last}</span>
      <button onClick={change}>change</button>
      
    </div>
  )
}

export default Name
