import './App.css'
import { useForm } from 'react-hook-form'


function App() {

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors,isSubmitting },
  } = useForm()


  async function handle(data){
    await new Promise((resolve)=>{
      setTimeout(resolve,5000);
      console.log("Data submitted !",data)
    }) 
  }

  return (
    <form onSubmit={handleSubmit(handle)}>
      <div>
        <label>First Name : </label>
        <input 
        type="text" 
        {...register('firstname',{required:true,minLength:{value:3,message:"Should be atleast 3 letters"}})}
        />
        {errors.firstname && <p className='text-red-500'>{errors.firstname.message}</p>}
      </div>
      <br />
      <div>
        <label>Middle Name : </label>
        <input 
        type="text" 
        {...register('middlename',{required:true,minLength:{value:3,message:"Should be atleast 3 letters"}})}
        
        />
        {errors.middlename && <p className='text-red-500'>{errors.middlename.message}</p>}
      </div>
      <br />
      <div>
        <label>Last Name : </label>
        <input 
        type="text" 
        {...register('lastname',{required:true,minLength:{value:3,message:"Should be atleast 3 letters"}})}
        
        />
        {errors.lastname && <p className='text-red-500'>{errors.lastname.message}</p>}
      </div>
      <br />
      <input 
      type="submit" 
      disabled={isSubmitting} 
      value={isSubmitting? "Submitting":"Submit"}/>
    </form>
  )
}

export default App
