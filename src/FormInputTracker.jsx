import React, { useState } from 'react'

const FormInputTracker = () => {
    const [input,setInput]=useState("")
    const change=(a)=>{
setInput(a.target.value)
    }
  return (
    <div>
      <input type="text" onChange={change} placeholder='enter someting'/>
      <div> Tracker: {input}</div>
    </div>
  )
}

export default FormInputTracker
