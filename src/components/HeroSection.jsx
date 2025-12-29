import { faUsers } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'

const HeroSection = () => {
  return (
    <div className='grid md:grid-cols-2 md:px-16 px-6 py-16 gap-10 mt-10 mb-10'>
      <div className='flex justify-center  flex-col  max-w-xl '>
        <h4 className='bg-yellow-500 rounded-3xl px-4 py-1  w-max text-sm md:text-base mb-4 text-black'>Academic excellence platform</h4>
        <h1 className=' font-bold text-3xl text-left md:text-6xl mb-6'>Collaborative Study Planning for Academic Success</h1>
        <p className='text-sm md:text-lg'>Transform your learning experience through structured collaboration,intelligent task management and shared knowledge repositories.Join thousands of students achieving their academic goals together</p>

        <Link to='/login' className='bg-amber-950 text-white p-3 w-max flex items-center px-4 py-3 mt-6 rounded hover:bg-black'> <FontAwesomeIcon icon={faUsers} className='me-3' /> Start Collaborating</Link>
      </div>
      <div className='flex justify-center items-center'>
        <img src="https://img.freepik.com/premium-photo/group-multiethnic-business-people-working-together-project-while-sitting-modern-office_673498-156.jpg?w=1480" alt="" className='w-3/4 md:w-full rounded-2xl' />
      </div>

    </div>
  )
}

export default HeroSection