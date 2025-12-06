import React, { useState } from 'react'

const Calculator = () => {
  const [num1, setNum1] = useState("")
  const [num2, setNum2] = useState("")
  const [result, setResult]=useState("")
  const add = () => {
    setResult(Number(num1) + Number(num2))
  }

  const sub = () => {
    setResult(Number(num1) - Number(num2))
  }

  const mul = () => {
    setResult(Number(num1) * Number(num2))
  }

  const div = () => {
    if (Number(num2) === 0) {
      setResult("Cannot divide by 0")
    } else {
      setResult(Number(num1) / Number(num2))
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" , border:"1px solid #e1cf06ff",borderRadius:"8px" }}>
      <h2>Simple Calculator</h2>
      <input
      
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        placeholder="Enter first number"
        style={{padding:"10px 20px"}}
      />
      <br />
      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        placeholder="Enter second number"
        style={{ marginTop: "10px",padding:"10px 20px" }}
      />
      <br /><br />
      <button onClick={add} style={{ backgroundColor:"#e1cf06ff", color:"#fcfbfbff" }}>+</button>
      <button onClick={sub} style={{ marginLeft: "5px",backgroundColor:"#e1cf06ff", color:"#fcfbfbff" }}>-</button>
      <button onClick={mul} style={{ marginLeft: "5px" ,backgroundColor:"#e1cf06ff", color:"#fcfbfbff"}}>*</button>
      <button onClick={div} style={{ marginLeft: "5px" ,backgroundColor:"#e1cf06ff", color:"#fcfbfbff"}}>/</button>
      <br /><br />
      <h3>Result: {result}</h3>
    </div>
  )
}

export default Calculator
