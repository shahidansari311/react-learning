import { useState } from 'react'
import './App.css'

function App() {

  const [task,setTask]=useState("");
  const [todos,setTodos]=useState([]);

  const addtodo=()=>{
    if(task.trim() === "") return;
    setTodos([...todos,{text:task , completed:false}]);
    setTask("");
  }

  const toggle=(i)=>{
    const up=[...todos];
    up[i].completed=!up[i].completed;
    setTodos(up);
  }

  const deletetodo=(index)=>{
    const up=todos.filter((_,i)=>i!=index);
    setTodos(up);
  }

  return (
    <>
      <div>Todo App</div>
      <div>
        <input 
        type="text"
        value={task}
        onChange={(e)=>setTask(e.target.value)}
        />
        <button onClick={addtodo}> Add</button>
        <ul>
          {todos.map((todo,index)=>(
            <li key={index} className={todo.completed ? "completed" : ""}>
              <span onClick={() => toggle(index)}>{todo.text}</span>
              <span onClick={() => deletetodo(index)}>X</span>
            </li>
          ))}
        </ul>
        </div>      
    </>
  )
}

export default App
