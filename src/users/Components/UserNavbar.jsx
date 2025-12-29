import { faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'

const UserNavbar = () => {
  return (
    <>
      <div  className='fixed top-0 left-0 md:left-[255px] pl-16 md:pl-6  h-20 right-0 px-6 border border-gray-300 flex justify-between z-50 items-center bg-white/80 backdrop-blur-md'>
        <h1 className=' text-xl md:text-2xl font-semibold text-black'>Welcome Back!!</h1>

        <div className='flex items-center gap-3 md:gap-5'>
          <Link to='/user/profile'>
            <FontAwesomeIcon icon={faUser} className='text-xl mt-0.5 ' />
          </Link>           
           <Link to='/login' className='bg-amber-950 text-white px-4 py-2 rounded hover:bg-black'>Sign out</Link>


        </div>

      </div>
    </>
  )
}

export default UserNavbar