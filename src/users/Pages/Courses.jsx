import { faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { getAllCoursesAPI, makePaymentAPI } from '../../services/allApi'
import { loadStripe } from '@stripe/stripe-js'
import { toast, ToastContainer } from 'react-toastify'


const Courses = () => {

  const handlePayment = async (course) => {
    const stripe = await loadStripe('pk_test_51SeWyiRs4ul5MZkqend9wgKTk06ZnZzlJWwpimB8ujDN53RxuSjt5cEYU5r1bOlvgBGZJBSwBG5dcOwQ3gdYs3SO00FJdS7dz2')

    try {

      const token = localStorage.getItem("token")
      if(!token){
        toast.error("please login to continue")
        return
      }
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }
      const reqBody = {
        courseId: course._id,
        title: course.title,
        price: course.price
      }


      const result = await makePaymentAPI(reqBody, reqHeader)
      console.log(result);

      const checkOutURL = result?.data?.url
      if (checkOutURL) {
        localStorage.setItem("paidCouseId",course._id)
        window.location.href = checkOutURL
      } else {
        toast.error("something went wrong")
      }
    }catch(err){
   console.log(err);
   
    }



  }


  const [courses, setCourses] = useState([])

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem("token")
        const reqHeader = {
          "Authorization": `Bearer ${token}`
        }
        const result = await getAllCoursesAPI(reqHeader)
        if (result.status == 200) {
          setCourses(result.data)

        }
      } catch (err) {
        console.log("error fetching courses...");

      }
    }
    fetchCourses()
  }, [])
  return (
    <div>
      <div className='flex flex-col md:flex-row items-start md:items-center justify-between  mt-5 px-5 md:px-10'>
        <div>
          <h1 className='text-3xl font-semibold mt-3 mb-2'>Courses</h1>
          <p>Unlock courses | Enhance your skills | Earn certification</p>
        </div>



      </div>
      {
        courses.length > 0 ?
          courses.map((course) => (
            <div key={course._id} className='w-full bg-gray-200 rounded p-6 mt-8 relative'>
              <button type='button' onClick={()=>handlePayment(course)} className='absolute top-4 right-4 bg-amber-950 text-white rounded shadow p-1'>
                {course.price}/-
              </button>
              <h1 className='font-semibold text-lg'>{course.title}</h1>
              <p className='text-sm text-gray-700 mb-4'>{course.description} </p>
              <hr className='text-gray-400 mb-4' />
              <div className='flex flex-wrap items-center gap-6 text-sm text-gray-700'>
                <p><span className='font-medium'>Level:</span>{course.level}</p>
                <p><span className='font-medium'>Duration:</span>{course.duration}</p>
                <p className='text-green-900'><FontAwesomeIcon icon={faStar} /><span>{course.rating}</span></p>
              </div>
            </div>
          ))
          :
          <p className='text-center text-gray-700'>No courses available</p>

      }
            <ToastContainer position='top-center' autoClose='2500' />

    </div>
  )
}

export default Courses