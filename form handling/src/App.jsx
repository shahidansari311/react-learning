import { useForm } from 'react-hook-form'
import './App.css'

function App() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors ,isSubmitting},
  } = useForm();

  // const delay=(d)=>{
  //   return new Promise((resolve,reject)=>{
  //     setTimeout(() => {
  //       resolve()
  //     }, d*1000);
  //   })
  // }

  const onSubmit=async (data)=>{
    // await delay(2)
    let r = await fetch("http://localhost:3000/", {
      method: "POST",
      headers: {
          "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
  });
    let res=await r.text()

    console.log(data,res)
    // if(data.Username!=="Shahid"){
    //   setError("myform",{message:"Your Username is invalid."})
    // }
  }

  return (
    <>
    {isSubmitting && <div className='load'>Loading.....</div> }
      <div className="container">
        <form action="" onSubmit={handleSubmit(onSubmit)}>
          <input type="text" {...register("Username", {required:true , minLength:{value:3,message:"min length is 3"},maxLength:{value:8,message:"max length is 8"}} )} />
          {errors.Username && <div className='red'>{errors.Username.message}</div>}
          <input type="password" {...register("password")}/>
          {errors.myform && <div className='red'>{errors.myform.message}</div>}
          <button disabled={isSubmitting } type="submit">Submit</button>
        </form>
      </div>
    </>
  )
}

export default App
