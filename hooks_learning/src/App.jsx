import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    Value of Count is : {count}
    <br />
    <div className="cont  ">
    <button onClick={()=>setCount(count+1)}> Increase </button>
    <button onClick={()=>setCount(count-1)} disabled={count==0}> Decrease </button>
    </div>
    </>
  )
}

export default App
