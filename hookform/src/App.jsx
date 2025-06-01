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
        {...register('firstname',{required:true})}
        
        />
      </div>
      <br />
      <div>
        <label>Middle Name : </label>
        <input 
        type="text" 
        {...register('middlename',{required:true})}
        
        />
      </div>
      <br />
      <div>
        <label>Last Name : </label>
        <input 
        type="text" 
        {...register('lastname',{required:true})}
        
        />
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
