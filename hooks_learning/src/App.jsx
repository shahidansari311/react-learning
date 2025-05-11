import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {count}
    <br />
    <div className="cont gap-2">
    <button onClick={()=>setCount(count+1)}> Click here </button>
    <button onClick={()=>setCount(count-1)}> Click here </button>
    </div>
    </>
  )
}

export default App
