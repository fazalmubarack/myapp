import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Axios = () => {
  const [post, setPost] = useState([])
  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/photos")
      .then((response) => {
        setPost(response.data)
      })
      .catch((error) => { console.log(error); })
  }, [])

  function handleDelete(id) {
    axios.delete(`https://jsonplaceholder.typicode.com/photos/${id}`)
      .then(() => {
        alert("deleted");
        setPost(post.filter((ab) => ab.id !== id))
      })
      .catch((error) => {
        console.log(error);

      })
  }
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Axios</h1>
      <ul>
        {post.map((a) => (
          <li key={a.id}> {a.title}
            <button onClick={() => { handleDelete(a.id) }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Axios
