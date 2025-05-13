import React from 'react'
import { useState } from 'react'
import Usercontext from './Usercontext'

const UsercontextProvider=({children})=>{
    const [user, setuser] = useState(null)
    return(
        
        <Usercontext.Provider value={{user,setuser}}>
        {children}
        </Usercontext.Provider>
          
    )
} 

export default UsercontextProvider
