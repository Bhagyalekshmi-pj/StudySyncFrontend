import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAward, faListCheck, faNoteSticky, faUsers } from '@fortawesome/free-solid-svg-icons'

const UserDashboard1 = () => {
  return (
    <>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10'>
        <div className='mx-4 flex justify-between items-center border border-gray-300 rounded p-5 shadow w-full'>
          <div>
            <FontAwesomeIcon icon={faUsers} className='text-xl text-amber-900' />
            <h2 className='text-xl md:text-2xl mt-2'>Total groups</h2>
          </div>
          <div>
            <p className='text-3xl md:text-4xl mt-1 font-bold'>6</p>
          </div>
        </div>

        <div className='mx-4 flex justify-between items-center border border-gray-300 rounded p-5 shadow w-full'>
          <div>
            <FontAwesomeIcon icon={faListCheck} className='text-xl text-green-900' />
            <h2 className='text-xl md:text-2xl mt-2'>Active Courses</h2>
          </div>
          <div>
            <p className='text-3xl md:text-4xl mt-1 font-bold'>3</p>
          </div>
        </div>

        <div className='mx-4 flex justify-between items-center border border-gray-300 rounded p-5 shadow w-full'>
          <div>
            <FontAwesomeIcon icon={faAward} className='text-xl text-gray-900' />
            <h2 className='text-xl md:text-2xl mt-2'>Completed Courses</h2>
          </div>
          <div>
            <p className='text-3xl md:text-4xl mt-1 font-bold'>2</p>
          </div>
        </div>

        <div className='mx-4 flex justify-between items-center border border-gray-300 rounded p-5 shadow w-full'>
          <div>
            <FontAwesomeIcon icon={faNoteSticky} className='text-xl text-amber-400' />
            <h2 className='text-xl md:text-2xl mt-2'>Shared Notes</h2>
          </div>
          <div>
            <p className='text-3xl md:text-4xl mt-1 font-bold'>9</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1  lg:grid-cols-[3fr_1fr] mx-4 md:mx-10 gap-8 py-10">

        <div>
          <h1 className='text-xl font-semibold mb-5 mt-5'>Weekly Progress</h1>
          <div className='flex justify-between mb-3'>
            <h2>Study Time</h2>
            <p>28/35 hours</p>
          </div>
          <div className='bg-green-800 w-full rounded-full h-3'>
            <div className='bg-amber-950 w-3/4 rounded-full h-3'></div>
          </div>

          <div className='flex justify-between mt-3 mb-3'>
            <h2>Tasks Completed</h2>
            <p>12/15 tasks</p>
          </div>
          <div className='bg-green-800 w-full rounded-full h-3'>
            <div className='bg-amber-950 w-3/4 rounded-full h-3'></div>
          </div>


          <div>
            <h1 className='text-xl font-semibold mb-5 mt-14'>Active Study Groups</h1>
            <div className='flex justify-between bg-gray-200 rounded p-3 border border-gray-200'>
              <div>
                <div className='flex gap-3'>
                  <FontAwesomeIcon icon={faUsers} className='text-xl mt-0.5 text-amber-950' />

                  <h2 className=' font-semibold'>Deep Learning</h2>
                </div>
                <p className='text-center'>8 members</p>
              </div>
              <div>
                View
              </div>
            </div>

            <div className='flex justify-between bg-gray-200 rounded p-3 border border-gray-200 mt-4'>
              <div>
                <div className='flex gap-3'>
                  <FontAwesomeIcon icon={faUsers} className='text-xl mt-0.5 text-green-900' />

                  <h2 className=' font-semibold'>Data Structures</h2>
                </div>
                <p className='text-center'>12 members</p>
              </div>
              <div>
                View
              </div>
            </div>

            <div className='flex justify-between bg-gray-200 rounded p-3 border border-gray-200 mt-4'>
              <div>
                <div className='flex gap-3'>
                  <FontAwesomeIcon icon={faUsers} className='text-xl mt-0.5 text-blue-800' />

                  <h2 className=' font-semibold'>Machine Learning</h2>
                </div>
                <p className='text-center'>6 members</p>
              </div>
              <div>
                View
              </div>
            </div>
          </div>



        </div>



        <div id='achievements' className='ms-0 lg:ms-8 border border-gray-300 rounded p-3 h-96'>
          <h1 className='text-xl font-semibold text-black'>Recent Achievements</h1>

          <div className='bg-gray-200 border border-gray-300 rounded p-3  mt-5'>
            <h2 className='font-semibold'>Study Streak</h2>
            <p>7 days in a row</p>
          </div>

          <div className='bg-gray-200 border border-gray-300 rounded p-3  mt-5'>
            <h2 className='font-semibold'>Team Player</h2>
            <p>Helped 5 group members</p>
          </div>

          <div className='bg-gray-200 border border-gray-300 rounded p-3  mt-5'>
            <h2 className='font-semibold'>Note Master</h2>
            <p>Created 10 shared notes</p>
          </div>



        </div>
      </div>



    </>
  )
}

export default UserDashboard1