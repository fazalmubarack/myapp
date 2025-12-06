//increment--------------------------------------------------------------
// 


// import React, { useCallback, useState } from 'react'
// import Title from './Title'
// import Count from './Count'
// import Button from './Button'

// const Parent2 = () => {
//     const [count1,setCount1]=useState(0) 
//        const [count2,setCount2]=useState(10)
// const incrementCounter1=useCallback(()=>{
//     setCount1(count1+1)
// },[count1])
// const incrementCounter2=useCallback(()=>{
//     setCount2(count2+1)
// },[count2])

//   return (
//     <div>
//       <Title/>
//       <Count count={count1} text="counter1"/>
//       <Button handleClick={incrementCounter1}>incrementCounter-1</Button>
//       <Count count={count2} text="counter2"/>
//       <Button handleClick={incrementCounter2}>incrementCounter-2</Button>
//     </div>
//   )
// }

// export default React.memo(Parent2)


//decrement------------------------------------------------------------


import React, { useCallback, useState } from 'react'
import Title from './Title'
import Count from './Count'
import Button from './Button'

const Parent2 = () => {
    const [count1,setCount1]=useState(0)
     const [count2,setCount2]=useState(0)
     const decrementCounter1=useCallback(()=>{
        setCount1(count1-1)
     },[count1])
const decrementCounter2=useCallback(()=>{
        setCount2(count2-2)
     },[count2])

  return (
    <div>
      <Title/>
      <Count count={count1} text="decrement1"/>
      <Button handleClick={decrementCounter1}>decrementCounter1</Button>
      <Count count={count2} text="decrement2"/>
      <Button handleClick={decrementCounter2}>decrementCounter2</Button>
    </div>
  )
}

export default React.memo(Parent2)
