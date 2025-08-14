// import axios from 'axios'
// import { zodResolver } from '@hookform/resolvers/zod';
// import { useForm } from 'react-hook-form'
// import { useNavigate } from 'react-router-dom'
// import * as Zod from 'zod';
// import { toast } from 'react-hot-toast';



// const Schema = Zod.object({
//   email: Zod.string()
//     .nonempty("Email is Required")
//     .regex(
//       /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
//       "Email is incorrect"
//     ),

//   password: Zod.string()
//     .nonempty("Password is Required")
//     .regex(
//       /^(?=.[a-z])(?=.[A-Z])(?=.\d)(?=.[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/,
//       "Password is incorrect"
//     ),
// });


// export default function Login() {
//   const navigate = useNavigate();
//   const { register, handleSubmit ,formState:{errors} } = useForm({
//     resolver:zodResolver(Schema)
//   });

//   async function handleLogin(values) {
  
//     console.log(values);

//     try {
//       const response = await axios.post("https://linked-posts.routemisr.com/users/signin", values);
//       console.log(response.data);
     
//       if (response?.data?.message === "success") {
//         localStorage.setItem("token", response.data.token)
//         toast.success("success")
      
//         navigate("/");
//       }
//     } catch (err) {
//        toast.error(err.response.data.error)
//     }
//   }

//   return (
//     <div className='bg-light py-5'>
//       <form className="max-w-sm mx-auto py-5" onSubmit={handleSubmit(handleLogin)}>
       



//         <div className="mb-5">
//           <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900">
//             Your Email
//           </label>
//           <input {...register("email")} type="email" id="email" className="border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"  />
//                    {errors.email &&<div className="p-4 my-3 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-red-200 dark:text-red-400" role="alert">
//   <span class="font-medium ">{errors.email.message}</span> 
// </div> }
//         </div>

//         <div className="mb-5">
//           <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900">
//             Your Password
//           </label>
//           <input {...register("password")} type="password" id="password" className="border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"  />
//                    {errors.password &&<div className="p-4 my-3 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-red-200 dark:text-red-400" role="alert">
//                     <span class="font-medium ">{errors.password.message}</span> 
// </div> }
//         </div>





      
//         <button
//           type="submit"
//           className="text-gray-900 hover:text-white border border-gray-800 hover:bg-gray-900 font-medium rounded-lg text-sm px-5 py-2.5"
//         >
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }



import axios from 'axios';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import * as Zod from 'zod';
import { toast } from 'react-hot-toast';
import { useContext } from 'react';
import { UserContext } from '../UseContext/ShareContexstProvider';

const Schema = Zod.object({
  email: Zod.string()
    .nonempty("Email is Required")
    .regex(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Email is incorrect"
    ),

 password: Zod.string()
  .nonempty("Password is Required")
})

export default function Login() {
let {APILogin} = useContext(UserContext)

  const navigate = useNavigate();
  const {register,handleSubmit,formState: { errors },
  } = useForm({
    resolver: zodResolver(Schema),
  });

  async function handleLogin(values) {
    console.log(values);

    try {
      const response = await axios.post( 'https://linked-posts.routemisr.com/users/signin',values);
      console.log(response.data)
  console.log(values);
      if (response?.data?.message === 'success') {
       localStorage.setItem('token', response.data.token);
        toast.success('Login successful');
        APILogin()
        navigate('/');
      }
    } catch (err) {
      toast.error(err.response.data.error);
    }
  }

  return (
    <div className="bg-light py-5">
      <form className="max-w-sm mx-auto py-5" onSubmit={handleSubmit(handleLogin)}>
        <div className="mb-5">
          <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900">
            Your Email
          </label>
          <input
            {...register('email')}
            type="email"
            id="email"
            className="border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
          />
          {errors.email && (
            <div
              className="p-4 my-3 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-red-200 dark:text-red-400"
              role="alert"
            >
              <span className="font-medium">{errors.email.message}</span>
            </div>
          )}
        </div>

        <div className="mb-5">
          <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900">
            Your Password
          </label>
          <input
            {...register('password')}
            type="password"
            id="password"
            className="border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
          />
          {errors.password && (
            <div
              className="p-4 my-3 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-red-200 dark:text-red-400"
              role="alert"
            >
              <span className="font-medium">{errors.password.message}</span>
            </div>
          )}
        </div>

        <button
          type="submit"
          className="text-gray-900 hover:text-white border border-gray-800 hover:bg-gray-900 font-medium rounded-lg text-sm px-5 py-2.5"
        >
          Login
        </button>
      </form>
    </div>
  );
}