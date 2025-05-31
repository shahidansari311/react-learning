import { useState } from "react";

function App() {

  const [color, setcolor] = useState('rgb(255,255,255)');

  const changebg=()=>{
    let r=Math.floor(256*Math.random());
    let g=Math.floor(256*Math.random());
    let b=Math.floor(256*Math.random());
    console.log(r,g,b);
    let color=`rgb(${r},${g},${b})`;
    setcolor(color);
  }

  return (
    <div style={{backgroundColor:color,height:'100vh'}}>
      <button className="p-5 border-1 font-bold text-3xl" onClick={changebg}>Click Here</button>
    </div>
  )
}

export default App
