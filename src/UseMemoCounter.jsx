import React, { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

const UseMemoCounter = () => {
    const [count1,setCount1]=useState(0)
        const [count2,setCount2]=useState(0)

        function increment1(){
            setCount1(count1+1)
        }
         function increment2(){
            setCount2(count2+1)
        }
         const evenOrOdd= useMemo(()=>{
let i=0;
            while(i<2000000000)i++;
           return count1%2===0
         },[count1])
            
        

  return (
    <div>
      <button onClick={increment1}>counter: {count1}</button>
      <span >{evenOrOdd?"even":"odd"}</span>
      <br /><br />
       <button onClick={increment2}>counter: {count2}</button>
    </div>
  )
}

export default UseMemoCounter
