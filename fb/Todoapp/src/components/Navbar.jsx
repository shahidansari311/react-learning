import React from 'react'

const Navbar = () => {
  return (
    <div 
    className='bg-orange-300 w-full h-[100px]
    flex justify-center items-center text-4xl font-bold'>
      <span className='text-cyan-600'>
        &lt;/ 
      </span>
        Todo List
        <span className='text-cyan-600'>
        &gt;
      </span>
    </div>
  )
}

export default Navbar
