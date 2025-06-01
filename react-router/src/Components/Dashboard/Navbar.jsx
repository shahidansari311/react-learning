import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <ul className='flex gap-2 bg-gray-500 justify-around'>
        <li>
            <NavLink className={({ isActive }) => isActive ? 'text-red-500' : ''} to='/dashboard/courses'>Courses</NavLink>
        </li>
        <li>
            <NavLink className={({ isActive }) => isActive ? 'text-red-500' : ''} to='/dashboard/mocktest'>Mock Test</NavLink>
        </li>
        <li>
            <NavLink className={({ isActive }) => isActive ? 'text-red-500' : ''} to='/dashboard/reports'>Reports</NavLink>
        </li>
        {/* <li>
            <Link to='/'></Link>
        </li> */}
      </ul>
    </div>
  )
}

export default Navbar
