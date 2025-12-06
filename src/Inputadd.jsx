import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Inputadd = () => {
    const [user, setUser] = useState([])
    const [username,setName]=useState("")
    const [email,setEmail]=useState("")
    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
            .then((response) => {
                setUser(response.data)
            })
            .catch((error) => {
                console.log(error);

            })
    }, [])

    const handleAdd=()=>{
        if(username.trim()===""|| email.trim()===""){
            alert("please enter name and email")
            return;
        }
        const newUser={username,email};
        axios.post("https://jsonplaceholder.typicode.com/users",newUser)
        .then((response)=>{
alert("user added successfully")
setUser([...user,response.data])
setName("")
setEmail("")
        })
        .catch((error)=>{
console.log(error);

        })
    }

    function handleDelete(id) {
        axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then(() => {
                alert("deleted")
                setUser(user.filter((ab) => ab.id !== id))
            })
            .catch((error) => {
                console.log(error);

            })
    }
    return (
        <div>
            <h1>USERS</h1>
            <div>
                <input type="text" placeholder='enter name' value={username} onChange={(e)=>setName(e.target.value)} />{"  "}
                <input type="text" placeholder='enter email' value={email} onChange={(e)=>setEmail(e.target.value)} />{"  "}
<button onClick={handleAdd}>Add User</button>
            </div>
            <ul>
                {user.map((a) => (
                    <li key={a.id}>Name: {a.username}  <br /> Email:{a.email}
                        <button onClick={() => { handleDelete(a.id) }}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Inputadd
