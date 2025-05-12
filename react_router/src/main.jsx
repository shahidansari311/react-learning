import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import { Router } from 'react-router-dom'
// import { Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, Router, RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import Contact from './components/Contact us/Contactus.jsx'
import User from './components/User/User.jsx'
import Github from './components/Github/Github.jsx'

// const router=createBrowserRouter([
//   {
//     path:'/',
//     element:<Layout/>,
//     children:[
//       {
//       path:"",
//       element:<Home/>
//     },
//     {
//       path:"About",
//       element:<About/>
//     },
//     {
//       path:"Contactus",
//       element:<Contact/>
//     },
//   ]
//   }
// ])

const router=createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout/>}>
      <Route path='' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contactus' element={<Contact/>}/>
      <Route path='User/:userid' element={<User/>}/>
      <Route path='Github' element={<Github/>}/>
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
