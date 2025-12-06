import React from 'react'
import { Link } from 'react-router-dom'

const SignUp = () => {
    return (
        <div>
            <form>
                <h1>Sign up</h1>
                <input type='text' placeholder='enter your name'></input><br></br>
                <input type='password' placeholder='enter your password'></input><br></br>
                <p>Already account <Link to='/'> login now</Link></p>
                
                
                 {/* <a href=''>Login now</a></p> */}
            </form>
        </div>
    )
}

export default SignUp
