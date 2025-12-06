
//increment--------------------------------------------------------------



// import React from 'react'

// const Button = ({handleClick,children}) => {
//     console.log("redering button--",children);
    
//   return (
//     <div>
//       <button onClick={handleClick}>{children}</button>
//     </div>
//   )
// }

// export default React.memo(Button)



//decrement------------------------------------------------------------


import React from 'react'


const Button = ({handleClick,children}) => {
    console.log("redering button",children);
  return (
    <div>
      <button onClick={handleClick}>{children}</button>
    </div>
  )
}

export default React.memo(Button)
