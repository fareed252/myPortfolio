import React from 'react'
import './project.css'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
    <div className="navbar">



        <ul>
            <li><NavLink to='/' >Home</NavLink></li>
            <li><NavLink to='/about'>About</NavLink></li>
            <li><NavLink to='/skills'>Skills</NavLink></li>
            <li><NavLink to='/project'>Projects</NavLink></li>
            <li><NavLink to='/contact'>Contact</NavLink></li>
        </ul>
        

       

    </div>
    </>
  )
}

export default Navbar