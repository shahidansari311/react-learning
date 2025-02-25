import { useState } from 'react'
import { useForm } from 'react-hook-form'
import './App.css'

function App() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors ,isSubmitting},
  } = useForm();

  const delay=(d)=>{
    return new Promise((resolve,reject)=>{
      setTimeout(() => {
        resolve()
      }, d*1000);
    })
  }

  const onSubmit=async (data)=>{
    await delay(2)
    console.log(data)
  }

  return (
    <>
    {isSubmitting && <div>Loading.....</div> }
      <div className="container">
        <form action="" onSubmit={handleSubmit(onSubmit)}>
          <input type="text" {...register("Username", {required:true , minLength:{value:3,message:"min length is 3"},maxLength:{value:8,message:"max length is 8"}} )} />
          {errors.Username && <div className='red'>{errors.Username.message}</div>}
          <input type="password" {...register("password")}/>
          <button disabled={isSubmitting} type="submit">Submit</button>
        </form>
      </div>
    </>
  )
}

export default App
