import React from 'react'
import useCustomInput from './useCustomInput'

const InputApp = () => {
    const {inputName,changeName,inputEmail,changeEmail}=useCustomInput()
  return (
    <div>
        
      <input type='text' placeholder='Name' onChange={changeName}/><br></br>
      <input type='email' placeholder='Email' onChange={changeEmail}/>
<h2>name: {inputName}</h2>
<h2>email: {inputEmail}</h2>
    
    </div>
  )
}

export default InputApp
