import React, { useEffect, useState } from 'react'

const Counterss = () => {
    const [count,setCount]=useState(0);

    useEffect(()=>{
        document.title=`Count: ${count}`;
    },[count]
);
  return (
    <div style={{textAlign:"center",marginTop:"50px"}}>
        <h2>Counter Example with useEffect</h2>
        <h3>Count:{count}</h3>
        <button onClick={()=> setCount(count +1)}>Increment</button>{" "}
        <button onClick={()=> setCount(count-1)}>Decrement</button>{" "}
        <button onClick={()=> setCount(0)}>Reset</button>
    </div>
  );
}

export default Counterss
