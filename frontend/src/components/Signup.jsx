import {Link, useNavigate} from "react-router";
import {useForm} from "react-hook-form"
import axios from 'axios'
function Signup(){

    const navigate=useNavigate()

    const {register, handleSubmit,formState: { errors }} = useForm()
  
    const onSubmit=async(data) => {
        try {
            if(data.password !== data.confirmpassword){
                alert("Password do not match")
                return
            }

            const res= await axios.post('http://localhost:4001/user/signup',{
                username:data.username,
                email:data.email,
                password:data.password,
                confirmpassword:data.confirmpassword
            })
            alert(res.data.message)
            navigate("/login")

        } catch (error) {
            if(error.response){
                alert(error.response.data.error)
            }else{
                alert("something went wrong!")
            }
        }
    }

    return(
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className=' min-h-screen bg-gray-200 flex items-center justify-center'>
            <div className='bg-gray-100 w-full max-w-md p-8 rounded-2xl shadow-md'>
                {/* Heading */}
                <h1 className=' text-3xl font-semibold text-center mb-8'>
                    Signup
                </h1>

                {/* Username */}
                <div className='mb-5'>
                    <label className=' text-gray-700 font-medium'>Username</label>
                    <input {...register("username", { required: "username is required" })} type="text" placeholder='Enter Your Username' className=' w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300' />
                    {errors.username && <span className='text-red-600 font-semibold'>Username is Required</span>}
                </div>

                {/* Email */}
                <div className='mb-5'>
                    <label className=' text-gray-700 font-medium'>Email</label>
                    <input {...register("email", { required: "Email is required" })} type="Email" placeholder='Enter Your Email' className=' w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300' />
                    {errors.email && <span className='text-red-600 font-semibold'>Email is Required</span>}
                </div>

                {/* Password */}
                <div className='mb-5'>
                    <label className=' text-gray-700 font-medium'>Password</label>
                    <input {...register("password", { required: "Password is required" })} type="Password" placeholder='Enter Your Password' className=' w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300' />
                    {errors.password && <span className='text-red-600 font-semibold'>Password is Required</span>}
                </div>

                {/* Confirm Password */}
                <div className='mb-5'>
                    <label className=' text-gray-700 font-medium'>Confirm Password</label>
                    <input {...register("confirmpassword", { required: "Confirm Password is required" })} type="Password" placeholder='Re-Type Password' className=' w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300' />
                    {errors.confirmpassword && <span className='text-red-600 font-semibold'>Confirm Password is Required</span>}
                </div>

                {/* Button */}
                <button type="submit" className=' w-full bg-blue-500 text-white py-3 rounded-xl text-lg font-medium hover:bg-blue-700 transition'>
                    Signup
                </button>

                {/* Signup Navigation */}
                <p className='text-center mt-5 text-gray-700'>
                    Have an Account?
                    <Link to="/Login" className='text-blue-500 cursor-pointer hover:underline'> Login</Link>
                </p>
            </div>
        </div>
      </form>
    )
}
export default Signup

