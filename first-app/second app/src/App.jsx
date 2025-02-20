import {useEffect, useState} from "react";
import "./App.css"

function App() {
  const[value,setvalue]=useState(0)
  useEffect(() => {
    alert("welcome")
  }, [])

  useEffect(() => {
    alert("value was changed")
  }, [value])
  
  return (
    <>
     <div>The count is {value}</div>
     <button onClick={()=>{setvalue(value +1)}}>Update </button>
    </>
  )
}

export default App
