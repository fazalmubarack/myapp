import React from 'react'
import { Link } from 'react-router-dom'

const Signin = () => {
  return (
    <div>
      
      <form>
        <h1>Sign In</h1>
      <input type='text' placeholder='enter your name'></input><br></br>
      <input type='password' placeholder='enter your password'></input><br></br>
      <p>create account <Link to='/up'>Register now</Link></p>
      </form>
    </div>
  )
}

export default Signin
