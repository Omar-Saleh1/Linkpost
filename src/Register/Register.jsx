import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import * as Zod from 'zod';



const Schema = Zod.object({
name:Zod.string().nonempty("Name is Required").max(20,"Max char 20").min(3,"Min char 3"),
email:Zod.string().nonempty("Email is Requird").regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"email incorect"),
password: Zod.string().nonempty("Password is Required") .regex( /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "Password is incorrect"),
rePassword:Zod.string().nonempty("rePassword is required"),
gender:Zod.string().regex(/^male|female$/),
dateOfBirth:Zod.coerce.date().refine((date)=>{
  let nowDate = new Date().getFullYear()
  let DateOfBirth = date.getFullYear()
  return (nowDate - DateOfBirth)>= 19
},"Date Of Birth Valiid")



}).refine ((date)=>date.password == date.rePassword ,{
  message:"password Must be Match rePassword",
  path:["rePassword"]
}

)




export default function Register() {
  const navigate = useNavigate();
  const { register, handleSubmit , formState:{errors}} = useForm(
   {
     resolver:zodResolver(Schema)
   }
  );
async function handleRegister(values) {
 

  try {
    const response = await axios.post("https://linked-posts.routemisr.com/users/signup", values);
    console.log(response.data);
    toast.success("Succesfull");
     console.log(values);

    if (response?.data?.message === "success") {
      navigate("/login");
    }

  } catch (err) {
    
    toast.error(err.response.data.error);
    console.log(err)
  }
}


  return (
    <div className='bg-light py-5'>
      <form className="max-w-sm mx-auto py-5" onSubmit={handleSubmit(handleRegister)}>
        <div className="mb-5">
          <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900">
            Your Name
          </label>
          <input {...register("name")} type="text" id="name" className="border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"  />
                     {errors.name &&<div className="p-4 my-3 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-red-200 dark:text-red-400" role="alert">
  <span className="font-medium ">{errors.name.message}</span> 
</div> }
        </div>

        <div className="mb-5">
          <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900">
            Your Email
          </label>
          
          <input {...register("email")} type="email" id="email" className="border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"  />
           

           {errors.email &&<div className="p-4 my-3 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-red-200 dark:text-red-400" role="alert">
  <span class="font-medium ">{errors.email.message}</span> 
</div> }




        </div>

        <div className="mb-5">
          <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900">
            Your Password
          </label>
          <input {...register("password")} type="password" id="password" className="border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"  />

                     {errors.password &&<div className="p-4 my-3 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-red-200 dark:text-red-400" role="alert">
  <span class="font-medium ">{errors.password.message}</span> 
</div> }



        </div>

        <div className="mb-5">
          <label htmlFor="rePassword" className="block mb-2 text-sm font-medium text-gray-900">
            Confirm Password
          </label>
          <input {...register("rePassword")} type="password" id="rePassword" className="border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"  />
              {errors.rePassword && <div className="p-4 my-3 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-red-200 dark:text-red-400" role="alert">
  <span class="font-medium ">{errors.rePassword.message}</span> 
</div> }
        </div>

        <div className="mb-5">
          <label htmlFor="gender" className="block mb-2 text-sm font-medium text-gray-900">
            Gender
          </label>
          <select {...register("gender")} id="gender" className="border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5">
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
              {errors.gender &&<div className="p-4 my-3 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-red-200 dark:text-red-400" role="alert">
  <span class="font-medium ">{errors.gender.message}</span> 
</div> }
        </div>

        <div className="mb-5">
          <label htmlFor="dateOfBirth" className="block mb-2 text-sm font-medium text-gray-900">
            Date Of Birth
          </label>
          <input {...register("dateOfBirth")} type="date" id="dateOfBirth" className="border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"  />

        {errors.dateOfBirth && <div class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">
  <span class="font-medium">{errors.dateOfBirth.message}</span></div>}
        
        </div>

        <button
          type="submit"
          className="text-gray-900 hover:text-white border border-gray-800 hover:bg-gray-900 font-medium rounded-lg text-sm px-5 py-2.5"
        >
          Register
        </button>
      </form>
    </div>
  );
}