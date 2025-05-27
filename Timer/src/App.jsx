import { useState } from "react"

function App() {

  const [timer, setTimer] = useState(0);



  return (
    <div className="container place-self-center mt-40">
      <div>
      <h1 className=" place-self-center text-3xl font-bold">Countdown Timer</h1>
      <div className="place-self-center"><input className="place-self-center border-1 m-4 pl-4" type="number" placeholder="Enter time..." />
      </div>
      <h2 className="place-self-center mt-4 mb-4 text-4xl">00:00</h2>
      </div>
      <div className="place-self-center">
        <button className="border-1 bg-blue-400 text-white p-3 mr-4 rounded-[10px]">Start</button>
        <button className="border-1 bg-blue-400 text-white p-3 rounded-[10px]">Pause</button>
        <button className="border-1 bg-blue-400 text-white p-3 rounded-[10px] ml-4">Reset</button>
      </div>
    </div>
  )
}

export default App
