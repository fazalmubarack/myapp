import React from 'react'
import "./navbar.css"
import { Link } from 'react-router-dom'


const Navbar = () => {
 
  return (
    <div>
      <nav>
        <div>
       <img id='img1' src='https://th.bing.com/th?id=OIF.sSebeL39A5J8%2f%2fFiObAwaQ&rs=1&pid=ImgDetMain&o=7&rm=3'/>
        <span className='pan'>Fanatic</span>
        </div>

        <div className='link'>
            {/* <<a href='#'>Home</a>
             <a href='#'>Services</a>
              <a href='#'>Projects</a>
               <a href='#'>Blog</a>
                <a href='#'>Pricing</a>
                 <a href='#'>Contact</a>> */}
                 <Link to='/'>Home</Link>
                 <Link to='/awesome'>Services</Link>
                 <Link to='/projects'>Projects</Link>
        </div>

        <div className='btngrp'>
            <button className='but'>Log in</button>
            <button className='but'>Get Started</button>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
