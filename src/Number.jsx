import React, { useState } from 'react'

const Number = () => {
    const [num,setNum]=useState([])
   
    function increment(){
    setNum([...num,num.length])
    }
   
    function decrement(){
if(num.length>0){
    num.pop();
    setNum([...num])
}
    }
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  )
}

export default Number
