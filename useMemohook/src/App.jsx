import { useState,useMemo } from 'react'
import './App.css'

function App() {
  const [input,Setinput]=useState(0);
  const [count, setCount] = useState(0);
  
  const handle=(num)=>{
    for(let i=0;i<1000000;i++) {};
    return num*2;
  }
  let value=useMemo(() => handle(input), [input])

  return (
    <>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
      <div>
        <input type="number" 
        value={input}
        onChange={(e)=>Setinput(e.target.value)}
        />
        <br />
        <h1>value is : {value}</h1>
      </div>
    </>
  )
}

export default App
