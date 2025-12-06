import React from 'react'
import './register.css'

const Register = () => {
  return (
    <div className='body'>

      
        
        <form className='main'>
          <div className='head '>Registration Form</div>
            <input type='text' placeholder='First Name' className='input bg-white text-primary'/>
             <input type='text' placeholder='Last Name' className='input bg-white text-primary'/><br></br>
             <input type='date' className='input bg-white text-black mt-2'/>
             <label className='gender bg-white text-black mt-2 ms-2 position-absolute'>Gender:<br></br>
                <input type='radio'  name='gender'/>Female
                <input type='radio' name='gender'/>Male
                <input type="radio" name='gender'/>Other
            </label><br></br>
            <input type='email' placeholder='Email' className='input bg-white text-black mt-2'/>
            <input type='phone' placeholder='Phone Number' className='input bg-white text-black mt-3 '/><br></br>
            <select className='select bg-white text-black mt-2 ' >
                <option>choose option</option>
                <option>choose op</option>
            </select><br></br><br></br>
            <button className='btn btn-primary w-100'> submit</button>
        </form>
      </div>

    
  )
}

export default Register
