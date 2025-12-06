import React, { useState } from 'react'

const LikeButton = () => {
    const [btn,setBtn] = useState("👍")
   
    const change=()=>{
        if(btn==="👍" ){
        setBtn("👎")
        
    }else{
        setBtn("👍")
        
    }
    }
  return (
    <div>
      <h2>button liked or unliked</h2>
      <button onClick={change}>{btn}</button>
    </div>
  )
}

export default LikeButton
