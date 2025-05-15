import { useEffect, useState } from 'react'
// import './App.css'
import { Todoprovider } from './contexts'
import { TodoForm, TodoItem } from './components'

function App() {

  const [Todos, setTodos] = useState([])

  const addTodo=(todo)=>{
      setTodos((prev)=>[{id:Date.now(),...todo},...prev])
  }

  const updateTodo=(id,todo)=>{
    setTodos((prev)=>prev.map((prevtodo)=>(prevtodo.id===id ? todo :prevtodo)))
  }

  const deleteTodo=(id,todo)=>{
    setTodos((prev)=> prev.filter((todo)=>todo.id!== id))
  }
  const togglecomplete=(id)=>{
    setTodos((prev)=>prev.map((prevtodo)=> prevtodo.id===id? {...prevtodo, completed: !prevtodo.completed}:prevtodo ))
  }


  useEffect(() => {
    const todos=JSON.parse(localStorage.getItem("todos"))

    if(todos && todos.length>0){
      setTodos(todos)
    }
  }, [])


  useEffect(() => {
    localStorage.setItem("todos",JSON.stringify(Todos))
  }, [Todos])
  
  

  return (
    <Todoprovider value={{Todos,addTodo,updateTodo,deleteTodo,togglecomplete}}>
   <div className="bg-[#172842] min-h-screen p-0">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white bg-blue-950 pt-3">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        {/* Todo form goes here */} 
                        <TodoForm/>
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {/*Loop and Add TodoItem here */}
                      {Todos.map((todo)=>(
                        <div key={todo.id} className='w-full'>
                          <TodoItem todo={todo}/>
                        </div>
                      ))}
                    </div>
                </div>
            </div>
      </Todoprovider>
  )
}

export default App
