import { useState } from 'react'
import './App.css'

function App() {

const handleClick=()=>{
  alert("clicked")
}
// const handleM=(e)=>{
//   setvalue(e.target.value)
// }

const handleM=(e)=>{
  setform({...form ,[e.target.name]:e.target.value})
  console.log(form)
}
// const[value,setvalue]=useState("Shahid")
const [form, setform] = useState({email:"",phone:""})


  return (
    <>
      <div className="button">
        <button onClick={handleClick}>Click here</button>
      </div>
      {/* <div className="red" onMouseOver={handleM}>
        I am a red
      </div> */}
      {/* <input type="text" value={value} onChange={handleM}/> */}
      <input type="text" name="email" value={form.email} onChange={handleM}/>
      <br/>
      <input type="text" name="phone" value={form.phone} onChange={handleM}/>
    </>
  )
}

export default App
