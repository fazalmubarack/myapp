import React, { useState } from 'react'
import { useContext } from 'react'
import { myContext } from './App'

const Good = () => {
    const {color,setColor}=useContext(myContext)
    

  return (
    <div>
     good {color}
     <button onClick={setColor("green")}>change</button>
    </div>
  )
}

export default Good
