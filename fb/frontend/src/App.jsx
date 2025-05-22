import { useState ,useEffect} from "react"
import axios from 'axios'

function App() {


  useEffect(()=>{
    axios.get('/api/users')
    .then((response)=>{
      setusers(response.data)
    })
    .catch((error)=>{
        console.log(error);
    })
  },[])

  const [users, setusers] = useState([])

  return (
    <div>
      <h1>Shahid Ansari</h1>
      <p>Users : {users.length}</p>

      {
        users.map((user)=>(
          <div key={user.id} className="text-xl font-bold flex flex-col mt-5">
            <hr />
            <h3>Name :{user.name}</h3>
            <p> Email : {user.email}</p>
            <p>Age :{user.age}</p>
            <hr />
          </div>
        ))
      }
    </div>
  )
}

export default App
