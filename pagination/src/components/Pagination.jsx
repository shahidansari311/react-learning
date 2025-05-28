import React,{useEffect, useState} from 'react'
import axios from 'axios';

const Pagination = () => {
    const [tableData, settableData] = useState();
    const [current, setCurrent] = useState(1);
    const [rows, setRows] = useState(10);
    const indexOfLast=current*rows;
    const indexOffirst=indexOfLast-rows;
    const currentitems=tableData?.users?.slice(indexOffirst,indexOfLast);
    const pages=Math.ceil(tableData?.total/rows)

    useEffect(()=>{
        axios.get('https://dummyjson.com/users?limit=0').then((response)=>{
            console.log(response);
            settableData(response?.data)
        })
    },[])

    const handleprevious=()=>{
        setCurrent((prev)=>Math.max(prev-1,1))
    }

    const handlenext=()=>{
        setCurrent((prev)=>Math.min(prev+1,pages))
    }

    const handlepageclick=(pagenumber)=>{
        setCurrent(pagenumber);
    }
  return (
    <div>
      <table className='table'>
        <thead>
            <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Email</th>
                <th>Gender</th>
            </tr>
        </thead>
        <tbody>
            {currentitems?.map((value,index)=>(
                <tr key={index}>
                    <td>{value.id}</td>
                    <td>{value.firstName}</td>
                    <td>{value.email}</td>
                    <td>{value.gender}</td>
                </tr>
            ))}
        </tbody>
      </table>
      <div className='pagination'>
        <button onClick={handleprevious}
        disabled={current===1}
        >Previous</button>
        {Array.from({length : pages},(_,index)=>(
            <button className={current===index+1 ? 'active':''}
            onClick={()=>handlepageclick(index+1)}
            >{index+1}</button>
        ))}
        <button onClick={handlenext}
        disabled={current===pages}
        >Next</button>
      </div>
    </div>
  )
}

export default Pagination
