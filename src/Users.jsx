import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Users = () => {
    const [user, setUser] = useState([])
    // const [name, setName] = useState("")
    // const [email, setEmail] = useState("")
    // const [edit, setEdit] = useState("")

    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
            .then((response) => {
                setUser(response.data)
            })
            .catch((error) => {
                console.log(error);

            })
    }, [])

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
    // const handleEdit = () => {
    //     setEdit(user.id)
    //     setName(user.name)
    //     setEmail(user.email)
    // }
    return (
        <div>
            <h1>USERS</h1>
            <ul>
                {user.map((a) => (
                    <li key={a.id}>Name: {a.username}  <br /> Email:{a.email}
                        {/* <button onClick={() => { handleEdit(a) }}>Edit</button> */}
                        <button onClick={() => { handleDelete(a.id) }}>Delete</button>

                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Users
