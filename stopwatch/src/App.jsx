import { useState ,useRef} from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState(0)
  const timeref = useRef(null)

  const handlestart=()=>{
    if (timeref.current !== null) return;
    timeref.current=setInterval(() => {
      setTime(time=>time+1);
    }, 1000)
  }

  const handlestop = () => {
    clearInterval(timeref.current)
    timeref.current = null
  }

  const handlereset = () => {
    clearInterval(timeref.current)
    timeref.current = null
    setTime(0)
  }
  return (
    <div>
      Time : {time}
      <div>
        <button onClick={handlestart}>Start</button>
        <button onClick={handlestop}>Stop</button>
        <button onClick={handlereset}>Reset</button>
      </div>
    </div>
  )
}

export default App
