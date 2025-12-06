import React, { useEffect, useState } from 'react'

const Commentfetch = () => {
    const [comment,setComment]=useState([])
     useEffect(()=>{
fetch('https://jsonplaceholder.typicode.com/comments')
      .then(response => response.json())
      .then((users) => setComment(users))
     },[])
  return (
    <div>
      <ul>
        {comment.map((a)=><li>{a.id}--{a.name}</li>)}
      </ul>

    </div>
  )
}

export default Commentfetch
