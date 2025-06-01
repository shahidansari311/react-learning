import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
    const navigate=useNavigate();

    
  return (
    <div>
      About page
      <button className=" border-1 p-4"onClick={()=>navigate('/')}>
        To Home page
      </button>
      <br />
      <button className=" border-1 p-4" onClick={()=>navigate('/dashboard')}>
        To Dashboard page
      </button>
    </div>
  )
}

export default About
