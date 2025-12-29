import React, { useEffect, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import { courseEnrollmentAPI } from '../../services/allApi'

const PaymentSuccess = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const courseId = searchParams.get("courseId")
 const hasEnrolled = useRef(false)
  useEffect(() => {
    const enrollCourse = async () => {
      if(hasEnrolled.current) return

      const token = localStorage.getItem("token")

      if(!token){
        token = localStorage.getItem("pendingToken")
        if(token){
          localStorage.setItem("token",token)
        }
      }
      
        if (!token) {
          navigate("/login")
          return
        }
        if (!courseId) {
          navigate("/user/my-courses")
          return
        }
      try {
        
        const reqHeader = {
          "Authorization": `Bearer ${token}`
        }
        const response = await courseEnrollmentAPI({ courseId }, reqHeader)
        if (response.status == 200) {
                  hasEnrolled.current = true

          toast.success("Enrolled successfully...")
          setTimeout(() => {
            navigate("/user/my-courses")
          }, 2000)
        }else{
          toast.error("Enrollment failed")
        }



      } catch (err) {
        console.log(err);
        toast.error("Something went wrong...")

      }
    }
    enrollCourse()
  }, [courseId,navigate])
  return (
    <div>
      <div className='flex justify-center items-center flex-col mx-auto py-16 '>
        <h1 className='text-green-600 font-semibold text-4xl mb-1'> Payment completed Successfully...</h1>
        <img src="https://fastpan.utiindia.in/WL-CNT/main/assest/img/success.gif" alt="" />


      </div>
      <ToastContainer position='top-center' autoClose='2500' />

    </div>
  )
}

export default PaymentSuccess