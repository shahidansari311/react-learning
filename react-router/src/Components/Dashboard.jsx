import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Dashboard/Navbar'

const Dashboard = () => {
  return (
    <div>
      <Navbar/>
      Dashboard Page
      <Outlet/>
    </div>
  )
}

export default Dashboard
