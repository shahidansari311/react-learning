import { useState,createContext } from "react"
import Card1 from "./Components/Card1";

const ThemeContext=createContext();

function App() {

  const [theme, setTheme] = useState('light');

  return (
    <div id="container" style={{backgroundColor:theme ==='light' ? 'beige':'black'}}
    className="h-[200px] w-[200px] flex justify-center align-center">
    <ThemeContext.Provider value={{theme,setTheme}}>
      <Card1/>
    </ThemeContext.Provider>

    </div>
  )
}

export default App
export {ThemeContext}