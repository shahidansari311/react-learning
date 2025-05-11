import { useState } from "react";

function App() {
  const [color, setcolor] = useState("Black");

  return (
    <>
      <div
        className="w-full h-screen duration-200"
        style={{ backgroundColor: color }}
      >
        <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2 text-2xl gap-3  rounded-xl px-3 py-2">
          <button  onClick={()=>setcolor("red")} className="bg-red-500 hover:bg-red-600 text-black font-bold py-2 px-5 rounded-full shadow-md transition duration-300 ease-in-out 
          border-4 border-white ">
            Red
          </button>

          <button onClick={()=>setcolor("yellow")}  className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-4 rounded-full shadow-md transition duration-300 ease-in-out border-4 border-white">
            Yellow
          </button>
          <button onClick={()=>setcolor("blue")} className="bg-blue-500 hover:bg-blue-600 text-black font-bold py-2 px-4 rounded-full shadow-md transition duration-300 ease-in-out border-4 border-white">
            Blue
          </button>
          <button onClick={()=>setcolor("purple")}  className="bg-purple-500 hover:bg-purple-600 text-black font-bold py-2 px-4 rounded-full shadow-md transition duration-300 ease-in-out border-4 border-white">
            Purple
          </button>
          <button onClick={()=>setcolor("lime")}  className="bg-lime-500 hover:bg-lime-600 text-black font-bold py-2 px-4 rounded-full shadow-md transition duration-300 ease-in-out border-4 border-white">
            Lime
          </button>
          <button  onClick={()=>setcolor("cyan")}  className="bg-cyan-500 hover:bg-cyan-600 text-black font-bold py-2 px-4 rounded-full shadow-md transition duration-300 ease-in-out border-4 border-white">
            Cyan
          </button>
          <button onClick={()=>setcolor("Fuchsia")}  className="bg-fuchsia-500 hover:bg-fuchsia-600 text-black font-bold py-2 px-4 rounded-full shadow-md transition duration-300 ease-in-out border-4 border-white">
            Fuchsia
          </button>
          <button onClick={()=>setcolor("indigo")}  className="bg-indigo-500 hover:bg-indigo-600 text-black font-bold py-2 px-4 rounded-full shadow-md transition duration-300 ease-in-out border-4 border-white">
            Indigo
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
