import React from 'react'

const EmployeeList = () => {
    let employee=[
        {id:1,name:"arfan",position:"manager"},
        {id:2,name:"babu",position:"tecnical head"},
        {id:3,name:"manoj",position:"HR"},
        {id:4,name:"abhi",position:"engineer"}
    ]
  return (
    <div>
      <ul>
        {employee.map((emp)=>
        <li key={emp.id}>Name: {emp.name} <br></br> Position: {emp.position}</li>
        )}
      </ul>
    </div>
  )
}

export default EmployeeList
