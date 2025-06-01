import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom';

const Home = () => {
    const [a,SetA]=useState('');
  return (
    <div>
      Home page

      <br />
      <input 
      className='border-1'
      type="text" 
      value={a}
      onChange={(e)=>SetA(e.target.value)}
      />
      {a && (
        <div className="mt-3">
          <Link
            to={`/students/${a}`}
            className="text-blue-600 underline hover:text-blue-800"
          >
            Go to student {a}'s page
          </Link>
        </div>
      )}
    </div>
  )
}

export default Home
