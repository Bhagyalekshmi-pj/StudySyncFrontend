import React from 'react'
import { Link } from 'react-router-dom'

const CTAsection = () => {
  return (
    <>
      <div id='ctaSection' className='w-full py-10 px-4 mt-16 text-center flex justify-center items-center flex-col'>
        <p className='text-center text-black font-semibold text-2xl md:text-3xl py-5'>Ready to Transform your Study Experience?</p>
        <p className='text-center text-black text-base md:text-lg  mt-2 max-w-2xl'>Join thousands of students who have already elevated their academic performance through collaborative learning</p>

        <Link to='/login' className='bg-amber-950 text-white  px-6 py-2  mt-5 rounded-lg hover:bg-black'>Get Started Free</Link>
      </div>
    </>
  )
}

export default CTAsection