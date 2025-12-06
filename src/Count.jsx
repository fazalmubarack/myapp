//increment--------------------------------------------------------------
// 


// import React from 'react'

// const Count = ({count,text}) => {
//     console.log(`rendering.....${text}`);
    
//   return (
//     <div>
//       <h2> {text} :{"  "} {count}</h2>
//     </div>
//   )
// }

// export default React.memo(Count)



//decrement------------------------------------------------------------


import React from 'react'

const Count = ({count,text}) => {
    console.log(`rendering ${text}`);
    
  return (
    <div>
      {text}:{"   "}{count}
    </div>
  )
}

export default React.memo(Count)

