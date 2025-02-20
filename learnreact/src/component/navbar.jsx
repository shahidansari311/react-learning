import React from 'react'

const navbar = (props) => {
  return (
    <div>
      <div className="logo">{props.lo}</div>
      <ul>
        <li>Home</li>
        <li>Contact</li>
        <li>About</li>
      </ul>
    </div>
  )
}

export default navbar
