import { useState } from 'react'
import Button from './Components/Button';

function App() {
  const [count, setCount] = useState(0)


  const handleClick=()=>{
    setCount(count+1);
  }
  return (
    <>
    <Button a={handleClick} text="click me">
      <h1>{count}</h1>
    </Button>
    </>
  )
}

export default App
