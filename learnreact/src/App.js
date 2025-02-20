import logo from './logo.svg';
import './App.css';
import { useState } from "react";
import Navbar from "./component/navbar"
import Footer from './component/footer';

function App() {
  const [value, setValue] = useState(0)

  return (
    <div className="App App-header">

      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}

      <Navbar lo="Shahid"/>
      <div className="value">     {value}</div>
      <button onClick={()=>{setValue(value+1)}}>Click here</button>
      <Footer/>
    </div>
  );
}

export default App;
