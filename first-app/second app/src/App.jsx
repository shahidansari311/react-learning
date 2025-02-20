import {useEffect, useState} from "react";
import "./App.css"
import Navbar from "./components/navbar";

function App() {
  const[value,setvalue]=useState(0)
  const[color,setcolor]=useState(0)

  useEffect(() => {
    alert("welcome")
  }, [])

  useEffect(() => {
    alert("value was changed")
    setcolor(color+1)
  }, [value])
  
  return (
    <>
    <Navbar color={"blue"+ color} />
     <div>The count is {value}</div>
     <button onClick={()=>{setvalue(value +1)}}>Update </button>
    </>
  )
}

export default App
