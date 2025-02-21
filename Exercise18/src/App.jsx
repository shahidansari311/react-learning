import { useState,useEffect } from 'react'
import './App.css'
import Card from "./components/cards"

function App() {

  return (
    <>
    {
        Card.map(items => (
            <Card userid={items.userId} id={items.id} title={items.title} body={items.body} />
          ))
        }
    </>
  )
}

export default App
