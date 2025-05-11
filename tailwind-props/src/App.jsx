import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <h1 className=' text-yellow-700 text-4xl  bg-green-400 rounded mb-5'>Tailwind </h1>
    <Card image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLCX4nr9nIBSm8W2w-TWgtn0bY9yFjJprbMQ&s" title="shahid" desc="This is a sample card prop in react"/>
    <Card/>
  </>
  )
}

export default App
