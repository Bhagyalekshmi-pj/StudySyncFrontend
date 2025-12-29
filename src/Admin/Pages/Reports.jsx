import { faAward, faListCheck, faNoteSticky, faUsers } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

const Reports = () => {
  return (
    <>
      <h1 className='text-2xl md:text-3xl font-semibold mt-6'>Reports and Analytics</h1>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10'>
        <div className='mx-4 flex justify-between items-center border border-gray-300 rounded p-5 shadow w-full'>
          <div>
            <FontAwesomeIcon icon={faUsers} className='text-xl text-amber-900' />
            <h2 className='text-xl md:text-2xl mt-2'> User growth </h2>
            <h2 className='text-sm'>last month</h2>
          </div>
          <div>
            <p className='text-3xl md:text-4xl mt-1 font-bold'>+25%</p>
          </div>
        </div>

        <div className='mx-4 flex justify-between items-center border border-gray-300 rounded p-5 shadow w-full'>
          <div>
            <FontAwesomeIcon icon={faListCheck} className='text-xl text-green-900' />
            <h2 className='text-xl md:text-2xl mt-2'>Active users </h2>
            <h2 className='text-sm'>this month</h2>
          </div>
          <div>
            <p className='text-3xl md:text-4xl mt-1 font-bold'>1236</p>
          </div>
        </div>

        <div className='mx-4 flex justify-between items-center border border-gray-300 rounded p-5 shadow w-full'>
          <div>
            <FontAwesomeIcon icon={faAward} className='text-xl text-gray-900' />
            <h2 className='text-xl md:text-2xl mt-2'>Notes created</h2>
            <h2 className='text-sm'>this week</h2>

          </div>
          <div>
            <p className='text-3xl md:text-4xl mt-1 font-bold'>456</p>
          </div>
        </div>

        <div className='mx-4 flex justify-between items-center border border-gray-300 rounded p-5 shadow w-full'>
          <div>
            <FontAwesomeIcon icon={faNoteSticky} className='text-xl text-amber-400' />
            <h2 className='text-xl md:text-2xl mt-2'>Platform time</h2>
            <h2 className='text-sm'>last 30 days</h2>

          </div>
          <div>
            <p className='text-3xl md:text-4xl mt-1 font-bold'>98%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1  lg:grid-cols-[1fr_1fr] mx-4 md:mx-10 gap-8 py-10">

        <div id='admincontent' className='rounded shadow-2xl ms-0 lg:ms-3 p-3 '>
          <div>
            <h1 className='text-xl font-semibold mb-5 p-2 mt-3'>User activity</h1>
            <div className='flex justify-between bg-gray-200 rounded p-3 border border-gray-200 mb-6'>
              <h2 className=' font-semibold'>Daily active users</h2>
              <p >847</p>
            </div>
            <div className='flex justify-between bg-gray-200 rounded p-3 border border-gray-200 mb-6'>
              <h2 className=' font-semibold'>weekly active users</h2>
              <p >1340</p>
            </div>

            <div className='flex justify-between bg-gray-200 rounded p-3 border border-gray-200'>
              <h2 className=' font-semibold'>Monthly active users</h2>
              <p >3348</p>
            </div>
          </div>




        </div>



        <div id='achievements' className='ms-0 lg:ms-8 border border-gray-300 rounded p-3 shadow-2xl'>
          <h1 className='text-xl font-semibold text-black'>Content statistics</h1>

          <div className='bg-gray-200 border border-gray-300 rounded p-3  mt-5'>
            <h2 className='font-semibold'>Total study groups</h2>
            <p>45</p>
          </div>

          <div className='bg-gray-200 border border-gray-300 rounded p-3  mt-5'>
            <h2 className='font-semibold'>Total notes</h2>
            <p>2346</p>
          </div>

          <div className='bg-gray-200 border border-gray-300 rounded p-3  mt-5'>
            <h2 className='font-semibold'>Total tasks</h2>
            <p>1600</p>
          </div>



        </div>
      </div>
    </>
  )
}

export default Reports