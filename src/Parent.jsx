import React from 'react'
import Child from './Child'


const Parent = () => {
  return (
    <div>
      <h1>parent component</h1>
      <Child name="John" age={25}/>
      <Child name="Alice" age={30}/>
    </div>
  )
}

export default Parent
