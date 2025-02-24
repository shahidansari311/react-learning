import Home from './components/home'
import './App.css'
import About from './components/About'
import User from './components/User'
import Login from './components/Login'
import Navbar from './components/navbar'
import {createBrowserRouter, RouterProvider} from "react-router-dom"

function App() {

  const router =createBrowserRouter([
    {
      path:"/",
      element:<><Navbar/> <Home/></> 
    },
    {
      path:"/login",
      element:<><Navbar/> <Login/></>
    },
    {
      path:"/about",
      element: <><Navbar/><About/></>
    },
    {
      path:"/user/:username",
      element: <><Navbar/><User/></>
    },
])

  return (
    <>
    
    <RouterProvider router={router}/>
    </>
  )
}

export default App
