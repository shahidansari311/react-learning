import React, { useEffect,useState } from 'react'

const Github = () => {
    const [data, setdata] = useState([])
    useEffect(() => {
      fetch('https://api.github.com/users/shahidansari310')
      .then((res)=>res.json())
      .then(data=>{
        console.log(data);
        setdata(data)
    })
    }, [])
    
  return (
    <div className='text-3xl bg-gray-500 p-10 text-shadow-fuchsia-700 text-white font-bold'>
      Github followers : {data.followers}
      <br/>
      Github username : {data.login}
      <img src={data.avatar_url} alt="Git picture" width={300} />

    </div>
  )
}

export default Github
