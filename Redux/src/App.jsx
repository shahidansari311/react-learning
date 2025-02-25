
import './App.css'
import { useSelector, useDispatch } from 'react-redux'
import { increment,decrement ,multiply} from './redux/counter/counterslice'

function App() {
  const count = useSelector((state) => state.counter.value)
  const dispatch=useDispatch()

  return (
    <>
      <div>
        <button onClick={() => dispatch(decrement())}>-</button>
        {count}
        <button onClick={() => dispatch(increment())}>+</button>
        <button onClick={()=>dispatch(multiply())}>*</button>
      </div>
    </>
  )
}

export default App
