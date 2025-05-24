import { useState, useEffect } from "react";

function App() {
  const [input, setinput] = useState("");
  const [todo, setTodo] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todo));
  }, [todo]);

  //Function to add todo
  const addTodo = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    setTodo([...todo, { text: input, checked: false }]);
    setinput("");
    console.log(todo);
  };

  //To handle checkbox
  const handlecheckbox = (index) => {
    const updatetodo = todo.map((item, i) =>
      i === index ? { ...item, checked: !item.checked } : item
    );
    setTodo(updatetodo);
  };

  //Copy button
  const copybtn = (todo) => {
    navigator.clipboard
      .writeText(todo.text)
      .then(() => alert("Copy to clipboard!"))
      .catch((error) => console.log(error.message));
  };

  //Delete button function
  const deletebtn = (index) => {
    const updatedTodos = todo.filter((_, i) => i !== index);
    setTodo(updatedTodos);
  };

  return (
    <div className="flex flex-col h-full items-center ">
      <div className="mt-3">Todo-list</div>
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
      <div className="container mx-auto max-w-md px-4">
        <ul>
          {todo.map((todos, index) => (
            <li key={index} className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={todos.checked}
                  onChange={() => handlecheckbox(index)}
                />
                <span
                  style={{
                    textDecoration: todos.checked ? "line-through" : "none",
                    marginLeft: "8px",
                  }}
                >
                  {" "}
                  {todos.text}
                </span>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={() => copybtn(todos)}
                  className="border-1 pl-3 pr-3 pt-2 pb-2 ml-3 mt-2 rounded-3xl bg-amber-300 hover:border-2 "
                >
                  Copy
                </button>
                <button
                  onClick={() => deletebtn(index)}
                  className=" hover:border-2 border-1 p-2 ml-3 mt-2 rounded-3xl bg-amber-300 "
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
