import React from 'react'

const List = () => {
    let numbers=[1,2,3,4,5];
    // let listItem=numbers.map((num)=><li>{num}</li>) 
  return (
    <div>
      <ul>
        {/* {listItem} */}
        {numbers.map((num)=>
        <li>{num}</li>
        )}
        </ul>
    </div>
  )
}

export default List
