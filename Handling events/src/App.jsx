import { useState } from 'react'
import './App.css'

function App() {

const handleClick=()=>{
  alert("clicked")
}
const handleM=(e)=>{
  setvalue(e.target.value)
}

const[value,setvalue]=useState("Shahid")

  return (
    <>
      <div className="button">
        <button onClick={handleClick}>Click here</button>
      </div>
      {/* <div className="red" onMouseOver={handleM}>
        I am a red
      </div> */}
      <input type="text" value={value} onChange={handleM}/>
    </>
  )
}

export default App
