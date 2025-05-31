import React, { useContext } from 'react'
import { UserContext } from '../App'

const Card3 = () => {
    const user=useContext(UserContext);
  return (
    <div>
      {user.name}
    </div>
  )
}

export default Card3
