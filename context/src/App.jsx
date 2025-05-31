import { useState ,createContext} from 'react'
import './App.css'
import Card1 from './Components/Card1'

const UserContext = createContext()
function App() {
  const [name,setName]=useState({name:"Shahid"});

  return (
    <>
    <UserContext.Provider value={name}>
    <Card1 />
    </UserContext.Provider>
    </>
  )
}

export default App
export {UserContext}