import React from 'react'
import Button from './Button'

const Navbar = ({count}) => {
  return (
    <>
    <div>
      <nav>
        <li>Home</li>
        <li>About</li>
        <li>Login</li>
      </nav>
      <Button count={count}/>
    </div>
    </>
  )
}

export default Navbar
