import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <ul className='flex gap-2 bg-gray-500 justify-around'>
        <li>
            <NavLink to='/'>Home</NavLink>
        </li>
        <li>
            <NavLink to='/about'>About</NavLink>
        </li>
        <li>
            <NavLink to='/dashboard'>Dashboard</NavLink>
        </li>
        {/* <li>
            <Link to='/'></Link>
        </li> */}
      </ul>
    </div>
  )
}

export default Navbar
