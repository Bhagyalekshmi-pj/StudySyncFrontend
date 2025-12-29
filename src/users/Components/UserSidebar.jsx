import { faBars, faComment, faHouse, faListCheck, faUser, faUsers } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const UserSidebar = () => {
  const [open,setOpen] = useState(false)
  return (
    <>
    <button className='md:hidden fixed top-4 left-4 z-50 bg-amber-950 p-3 rounded text-white' onClick={()=>setOpen(!open)}>
      <FontAwesomeIcon icon={faBars} />
      
    </button>
      <div className={`fixed left-0 top-0 p-6 w-64 h-screen border border-gray-300 z-40 rounded ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
        <div className='flex gap-4 mt-5'>
          <img src="https://toppng.com/uploads/preview/open-book-icon-png-download-book-black-and-white-11563256975aruucvosij.png" alt="" style={{ height: '30px', width: '30px' }} className='mt-1' />
          <h1 className='text-3xl text-black font-semibold '>StudySync</h1>
        </div>
        <ul className='mt-10 ms-3 text-gray-600'>
          <li>
            <Link to=".">
              <div className='flex gap-2 mb-5 hover:bg-gray-300 rounded-lg py-2 px-3'>
                <FontAwesomeIcon icon={faHouse} className='text-xl mt-0.5' />
                <h1 className='text-xl font-semibold'>Dashboard</h1>
              </div>
            </Link>
          </li>
          <li>
            <Link to="/user/study-groups">
              <div className='flex gap-2 mb-5  hover:bg-gray-300 rounded-lg py-2 px-3'>
                <FontAwesomeIcon icon={faUsers} className='text-xl mt-0.5' />
                <h1 className='text-xl font-semibold'>Study Groups</h1>
              </div>
            </Link>
          </li>
          <li>
            <Link to="/user/courses">
              <div className='flex gap-2 mb-5  hover:bg-gray-300 rounded-lg py-2 px-3'>
                <FontAwesomeIcon icon={faListCheck} className='text-xl mt-0.5' />
                <h1 className='text-xl font-semibold'>Courses</h1>
              </div>
            </Link>
          </li>
         
          <li>
            <Link to="/user/profile">
              <div className='flex gap-2 mb-5  hover:bg-gray-300 rounded-lg py-2 px-3'>
                <FontAwesomeIcon icon={faUser}className='text-xl mt-0.5' />
                <h1 className='text-xl font-semibold'>Profile</h1>
              </div>
            </Link>
          </li>
        </ul>
      </div>

      {open && (
        <div onClick={()=>setOpen(false)} className='fixed inset-0 bg-black md:hidden bg-opacity-30'>

        </div>
      )}
    </>
  )
}

export default UserSidebar