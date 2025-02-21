import { useState } from 'react'
import './App.css'

function App() {

const handleClick=()=>{
  alert("clicked")
}

  return (
    <>
      <div className="button">
        <button onClick={handleClick}>Click here</button>
      </div>
    </>
  )
}

export default App
