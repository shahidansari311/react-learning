import './App.css'
import { Routes,BrowserRouter, createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from './Components/Home'
import About from './Components/About'
import Dashboard from './Components/Dashboard'
import Params from './Components/Params'

function App() {

  const route=createBrowserRouter(
    [
      {
        path:"/",
        element:<Home/>
      },
      {
        path:"/about",
        element:<About/>
      },
      {
        path:"/dashboard",
        element:<Dashboard/>
      },
      {
        path:"/student/:id",
        element:<Params/>
      }
    ]
  )

  return (
    <div>
      <RouterProvider router={route}>
        Hello
      </RouterProvider>
    </div>
  )
}

export default App
