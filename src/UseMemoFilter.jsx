import React, { useMemo, useState } from 'react'

const UseMemoFilter = () => {
    const [search,setSearch]=useState("")
    const User=["megha","rahul","asha","anu","kiran","manu","sara"]
    const filteredUser=useMemo(()=>{
        return User.filter((users)=>
            users.toLowerCase().includes(search.toLowerCase())
        )
    },[search])

  return (
    <div>
      <h2>
        useMemo Filter Example
      </h2>
      <input type="text" placeholder='Search User' value={search} onChange={((e)=>setSearch(e.target.value))}/>
      <ul>
      {filteredUser.map((users,index)=>(
<li key={index}>{users}</li>
      ))}
</ul>
<p>
  
</p>
    </div>
  )
}

export default UseMemoFilter
