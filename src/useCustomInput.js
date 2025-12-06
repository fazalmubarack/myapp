import React, { useState } from 'react'

const useCustomInput = () => {
  const [inputName,setInputName]=useState("")
  const changeName=(a)=>{setInputName(a.target.value)}
  const [inputEmail,setInputEmail]=useState("")
  const changeEmail=(f)=>{setInputEmail(f.target.value)}
  return {inputName,changeName,inputEmail,changeEmail}
}

export default useCustomInput
