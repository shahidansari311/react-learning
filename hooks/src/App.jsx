import { useState, useCallback,useEffect,useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(false);
  const [char, setChar] = useState(false);
  const [Password, setPassword] = useState("A");

  const passwordref=useRef(null);

  const passwordgenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (number) str += "0123456789";
    if (char) str += "@#$%^&*)_*(";
    for (let i = 0; i <= length; i++) {
      let c = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(c);
    }
    setPassword(pass);
  }, [length, number, char, setPassword]);


const copyPassword=useCallback(()=>{
  window.navigator.clipboard.writeText(Password);
  passwordref.current?.select();
},[Password])

  useEffect(() => {
    passwordgenerator();
  }, [length,number,char,passwordgenerator])
  

  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg m-8 text-orange-600 p-5 bg-gray-500 text-2xl">
        <div className="font-bold text-white mb-3">Password Generater</div>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={Password}
            className="outline-none w-full py-1 px-3 bg-white"
            placeholder="password"
            readOnly
            ref={passwordref}
          />
          <button onClick={copyPassword}className="outline-none bg-blue-500 text-white px-3 py-0.5 shrink-0">
            COPY
          </button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e)=>{setLength(e.target.value)}}
            />
            <label>Length: {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={number}
              id="numberInput"
              onChange={()=>setNumber((prev)=>!prev)}
              />
            <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={char}
              id="characterInput"
              onChange={() => {
                setChar((prev) => !prev);
              }}
            />
            <label htmlFor="characterInput">Characters</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
