import React, { useState } from 'react'

const ToDoList = () => {
    const [task,setTask]=useState("") 
    const [tasks,setTasks]=useState([]) 
    function handleAddTask(){
        if(task.trim() !==""){
            setTasks([...tasks,task]) 
            setTask("") 
        }
       
    }
     function handleDeleteTask(index){
            const updatedTask=tasks.filter((item,i)=> i!== index)
            setTasks(updatedTask)
        }
  return (
    <div>
      <h1>To Do List</h1>
      <input type="text" value={task} onChange={(e)=>{setTask(e.target.value)}} placeholder='Enter a task'/>
      <button onClick={handleAddTask}>Add</button>

      <ul>
        {tasks.map((item,index)=>
        <li key={index}> {item}    <button onClick={()=>{handleDeleteTask(index)}}>Delete</button> </li>
        )}
      </ul>
    </div>
  )
}

export default ToDoList
