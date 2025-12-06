import React, { useReducer } from 'react'

function reducer(state,action){
switch(action.type){
    case "change":
        return "red"
        break;
        default:
            break;
}
}

const Colorchange = () => {
    const [count,dispatch]=useReducer(reducer,"green")
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=> dispatch({type:"change"})}>change</button>
    </div>
  )
}

export default Colorchange
