import React from 'react'
import Landing from './Landing';
import Awesome from './Awesome';
import Projects from './Projects';
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom';
import Home from './Home';
import About from './About';
import Contactus from './Contactus';
import Signin from './Signin';
import SignUp from './SignUp';

const ReactRouter = () => {
  return (
    <div>
       <BrowserRouter>
       <Link to='/'>Home</Link>{"     "}
       <Link to='/home'>Contact</Link>{"     "}
        <Link to='/about'>About</Link>
        <Link to=''>hgc</Link>

      <Routes>
        
        <Route path='/' element={<Landing/>}></Route>
        <Route path='/home' element={<Awesome/>}></Route>
        <Route path='/about' element={<Projects/>}></Route>
        
      </Routes>
      </BrowserRouter>


      {/* <BrowserRouter>
      <Link to='/'>Home</Link> {"               "}
      <Link to='/about'>About</Link>{"               "}
      <Link to='/contactus'>Contact-Us</Link>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/contactus' element={<Contactus/>}></Route>
      </Routes>
      </BrowserRouter> */}


      {/* <BrowserRouter>
      
          <Routes>
            <Route path='/' element={<Signin/>}></Route>
            <Route path='/up' element={<SignUp/>}></Route>
          </Routes>
      </BrowserRouter> */}
    </div>
  )
}

export default ReactRouter
