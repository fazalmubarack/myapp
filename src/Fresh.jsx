import React, { useState } from 'react'

const Fresh = () => {
    const[text,setText]=useState("heyy")
    const[Button,setButton]=useState("hide text")

    function hideText(){
        if (text == "") {
            setText("heyy")
        setButton("hide text")
    }
    else{
        setText("")
        setButton ("show text")
    }
}
    
  return (

    <div>
      <h1>{text}</h1>
      <button onClick={hideText}>{Button}</button>
    </div>
  )
}

export default Fresh
