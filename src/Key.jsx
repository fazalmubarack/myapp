import React from 'react'

const Key = () => {
    let list=[
        {id:1,name:"apple"},
        {id:2,name:"banana"},
        {id:3,name:"orange"}
    ]
  return (
    <div>
      <ul>
        {list.map((a)=>
        <li key={a.id}>{a.name}</li>
        )}
      </ul>
    </div>
  )
}

export default Key
