import React from 'react'
import { useState } from 'react'
import {  useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import { loginAPI, registerAPI } from '../services/allApi'

const Auth = () => {

  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: ""
  })
  console.log(userDetails);

   const [isSignUp, setIsSignUp] = useState(false)
  const navigate = useNavigate()

  const handleRegister = async () => {
    const { username, email, password } = userDetails

    if (!username || !email || !password) {
      toast.info("please fill the form completely")
    } else {
      // api call
      const result = await registerAPI({ username, email, password })
      console.log(result);
      if (result.status == 200) {
        toast.success("Sign up successfull..")
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
        navigate("/login")
      } else if (result.status == 400) {
        toast.warning(result.response.data)
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
      }else{
        toast.error("something went wrong")
        setUserDetails({
          username:"",
          email:"",
          password:""
        })
      }


    }
  }

  const handleLogin = async ()=>{
    const {email,password} = userDetails
    if(!email || !password){
      toast.info("please fill the form")
    }else{
      // api call
      const result = await loginAPI({email,password})
      console.log(result);
      if(result.status == 200){
        toast.success("Login successful....")
        localStorage.setItem("existingUser",JSON.stringify(result.data.existingUser))
        localStorage.setItem("token",result.data.token)
       setTimeout(()=>{
         if(result.data.existingUser.role == "admin"){
          navigate("/admin")
        }else{
          navigate("/user")
        }
       },3500)
      }
      
    }
  }

  return (
    <div id='signIn' className='min-h-screen flex flex-col items-center px-4'>
      <div className='flex gap-4 p-5 justify-center items-center'>
        <h1 className='text-3xl text-amber-950 font-semibold '>StudySync</h1>
      </div>
      <div className='flex justify-center text-center mb-20 mt-5 w-full'>
        <div className='w-full max-w-md border  shadow-2xl rounded p-8'>
          <h1 className='text-3xl font-semibold mb-10  text-amber-950'>{isSignUp ? "Sign Up" : "Sign In"}</h1>

          {isSignUp && (
            <input value={userDetails.username} onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })} type="text" placeholder='Enter your Username' className='border border-gray-400 mt-10 mb-3 rounded w-full p-2 bg-gray-100' />
          )}
          <input value={userDetails.email} onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })} type="text" placeholder='Enter your email' className={`border ${isSignUp ? "mt-5" : "mt-10 mb-3"} border-gray-400 rounded w-full p-2 bg-gray-100`} />
          <input value={userDetails.password} onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })} type="password" placeholder='Enter your password' className='border mt-8 border-gray-400 rounded w-full p-2 bg-gray-100' />
          {isSignUp && (
            <h6 className=' mt-3 cursor-pointer text-amber-950 text-xs'>forgot password?</h6>

          )}
          <button onClick={isSignUp ? handleRegister : handleLogin }  className='bg-amber-950 text-white w-full p-3 mt-8 mb-8 rounded hover:bg-black'>{isSignUp ? "Sign up" : "Sign in"}</button>

          <h4 className='text-gray-900 mb-5 text-sm'>
            {isSignUp ? (
              <>  Already have an account?{""}
                <span className='text-amber-950'
                  onClick={() => setIsSignUp(false)}>
                  Sign in
                </span>
              </>
            ) : (
              <>
                Don't have an account?{""}
                <span className='text-amber-950'
                  onClick={() => setIsSignUp(true)}>
                  Sign up
                </span>
              </>
            )

            }
          </h4>

        </div>

      </div>
      <ToastContainer position='top-center' autoClose='2500' />
    </div>
  )
}

export default Auth