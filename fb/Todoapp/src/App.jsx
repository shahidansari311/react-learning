import { useState, useEffect } from "react";

function App() {
  const [input, setinput] = useState("");
  const [todo, setTodo] = useState([]);

  const addTodo = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    setTodo([...todo, input]);
    setinput("");
    console.log(todo);
  };

  return (
    <div className="flex flex-col h-full items-center">
      <div>Todo-list</div>
      <hr className="w-100 m-3 " />
      <div>
        <input
          type="text"
          className="border-1 rounded-3xl p-2"
          placeholder="Enter your todo here"
          value={input}
          onChange={(e) => setinput(e.target.value)}
        />
        <button
          className="ml-3 border-1 pl-3 pr-3 pt-2 pb-2 rounded-3xl bg-emerald-400"
          onClick={addTodo}
        >
          Add
        </button>
      </div>
      <hr className="w-100 m-3 " />
      <div className="container">
        <ul>
          {todo.map((todos, index) => (
            <li key={index}>{todos}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
