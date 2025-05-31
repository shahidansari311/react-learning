import React from 'react'
import { useContext } from 'react'
import { ThemeContext } from '../App'

const Card3 = () => {
    const {theme,setTheme}=useContext(ThemeContext);

    const togglee=()=>{
        if(theme==='light'){
            setTheme('dark');
        }
        else{
            setTheme('light');
        }
    }

  return (
    <div>
      <button className='p-2 border-1' onClick={togglee}>Click Here</button>
    </div>
  )
}

export default Card3
