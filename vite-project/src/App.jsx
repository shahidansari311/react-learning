import React from "react"

// const reactelement={
//     type:"a",
//     props:{
//         href:"https://google.com",
//         target:'_blank'
//     },
//     children:'click me to visit google'
// }

const reactelement=React.createElement(
  'a',
  {href:'https://google.com',target:"_blank"},
  'click me to visit google'
)


function App() {
const username="Shahid";

  return (
  // reactelement  
  // <App/>

  <>
  <h1>
    Hello my name is {username}
    </h1>
    </>
  )
}

export default App
