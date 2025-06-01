import './App.css'
import { Routes,BrowserRouter, createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from './Components/Home'
import About from './Components/About'
import Dashboard from './Components/Dashboard'
import Params from './Components/Params'
import Navbar from './Components/Navbar'
import Courses from './Components/Dashboard/Courses'
import Mocktest from './Components/Dashboard/Mocktest'
import Reports from './Components/Dashboard/Mocktest'

function App() {

  const route=createBrowserRouter(
    [
      {
        path:"/",
        element:
        <div>
          <Navbar/>
          <Home/>
        </div>
      },
      {
        path:"/about",
        element:
        <div>
          <Navbar/>
          <About/>
        </div>
      },
      {
        path:"/dashboard",
        element:
        <div>
          <Navbar/>
          <Dashboard/>
        </div>,
        children:[
          {
            path:'courses',
            element:<Courses/>
          },
          {
            path:'mocktest',
            element:<Mocktest/>
          },
          {
            path:'reports',
            element:<Reports/>
          }
        ]
      },
      {
        path:"/student/:id",
        element:
        <div>
          <Navbar/>
          <Params/>
        </div>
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
