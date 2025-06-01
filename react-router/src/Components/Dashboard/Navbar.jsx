import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <ul className='flex gap-2 bg-gray-500 justify-around'>
        <li>
            <NavLink to='/dashboard/courses'>Courses</NavLink>
        </li>
        <li>
            <NavLink to='/dashboard/mocktests'>Mock Test</NavLink>
        </li>
        <li>
            <NavLink to='/dashboard/reports'>Reports</NavLink>
        </li>
        {/* <li>
            <Link to='/'></Link>
        </li> */}
      </ul>
    </div>
  )
}

export default Navbar
