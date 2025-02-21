import React from 'react'
import { useState } from 'react'


function App() {
    const [cards, setcards] = useState(["https://jsonplaceholder.typicode.com/posts"])


const Card = (cards) => {
    return (
        <>
          <div className="cards">{cards.userId}</div>
          <div className="cardss">{cards.id}</div>
          <div className="card">{cards.title}</div>
          <div className="cards">{cards.body}</div>
        </>
      )
}
}

export default Card
 