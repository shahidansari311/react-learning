import { createContext,useContext } from "react";

export const  TodoContext = createContext({
    todos:[{
        id:1,
        todo:"message",
        completed :false,
    }
    ],
    addTodo:(todo)=>{},
    updateTodo:(id,todo)=>{},
    deleteTodo:(id)=>{},
    togglecomplete:(id)=>{}
})

export const usetodo=()=>{
    return useContext(TodoContext)
}

export const Todoprovider=TodoContext.Provider  