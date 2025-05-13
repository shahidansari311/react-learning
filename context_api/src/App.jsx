import Login from "./Components/Login"
import Profile from "./Components/Profile"
import UsercontextProvider from "./context/UsercontextProvider"


function App() {

  return (
    <UsercontextProvider>
      <h1 className="text-white text-3xl font-bold flex justify-center ">React with chai</h1>
      <Login/>
      <Profile/>
    </UsercontextProvider>
  )
}

export default App
