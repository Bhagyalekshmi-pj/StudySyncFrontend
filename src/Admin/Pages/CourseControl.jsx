import React, { useState } from 'react'
import { addCourseAPI } from '../../services/allApi'
import { toast, ToastContainer } from 'react-toastify'

const CourseControl = () => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [level, setLevel] = useState("")
  const [duration, setDuration] = useState("")
  const [price, setPrice] = useState("")
  const [rating, setRating] = useState("")


  const handleSave = async () => {
    const token = sessionStorage.getItem("token")
    const reqHeader = {
      "authorization": `Bearer ${token}`
    }
    const reqBody = {
      title,
      description,
      level,
      duration,
      price,
      rating
    }
    const result = await addCourseAPI(reqBody, reqHeader)
    console.log(result);
    if (result.status == 200) {
      toast.success("Course added successfully");

    }

  }
  return (
    <>
      <div className='min-h-screen bg-gray-100 p-6'>
        <div className='max-w-3xl mx-auto bg-white rounded-xl shadow-md p-6'>
          <h2 className='text-3xl font-semibold mb-4'>Add course</h2>

          <form>
            <div className='mb-1'>
              <label htmlFor="Group name *">Course Title</label>
              <input value={title} onChange={(e)=>setTitle(e.target.value)} className='w-full bg-gray-300 p-2 rounded mb-1' type="text" placeholder=' Enter Course Title' />
            </div>
            <div className='mb-4'>
              <label htmlFor="Group name *"> Description</label>
              <input  value={description} onChange={(e)=>setDescription(e.target.value)} className='w-full bg-gray-300 p-2 rounded mb-1' type="text" placeholder=' Enter Course Description ' />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className='block text-sm font-medium mb-1 '>Level</label>
                <select  value={level} onChange={(e)=>setLevel(e.target.value)} className='w-full border rounded px-4 py-2 focus-outline-none'>
                  <option value="">Select level</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
              <div>
                <label className='block text-sm font-medium mb-1 '>Duration</label>
                <input  value={duration} onChange={(e)=>setDuration(e.target.value)} type="text" placeholder='eg: 6 weeks' className='w-full p-2 rounded bg-gray-300' />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className='block text-sm font-medium mb-1 '>Price</label>
                <input  value={price} onChange={(e)=>setPrice(e.target.value)} type="text" placeholder='Enter pricing' className='w-full p-2 rounded bg-gray-300' />
              </div>
              <div>
                <label className='block text-sm font-medium mb-1 '>Rating</label>
                <input  value={rating} onChange={(e)=>setRating(e.target.value)} type="text" placeholder='Enter rating' className='w-full p-2 rounded bg-gray-300' />
              </div>
            </div>
            <div className='flex justify-end gap-3 pt-4'>
              <button type='button' className='bg-amber-950 text-white p-2 rounded'>
                Cancel
              </button>
              <button onClick={handleSave} type='button' className='bg-amber-950 text-white p-2 rounded'>
                Save
              </button>
            </div>
          </form>
        </div>

      </div>
      <ToastContainer position='top-center' autoClose='2500' />

    </>
  )
}

export default CourseControl