import React, { useEffect, useState } from 'react'

const Fetching = () => {
    const [data,setData]=useState([])

    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then((res) => {setData(res)})

    },[])
  return (
    <div>
      <ul>
        {data.map((a)=><li>{a.name}-{a.username}--{a.email}</li>)}
      </ul>
    </div>
  )
}

export default Fetching
