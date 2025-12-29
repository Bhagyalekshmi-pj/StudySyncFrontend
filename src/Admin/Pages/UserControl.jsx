import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

const UserControl = () => {
  return (
    <>
      <div className='px-4 md:px-10 mt-6'>
        <h1 className='text-3xl font-semibold'>Manage Users</h1>
        <p className='mt-3'>View and manage all registered users</p>
        <div className='relative w-full mt-10 max-w-sm'>
          <FontAwesomeIcon icon={faMagnifyingGlass} className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-lg' />
          <input type="text" placeholder= ' Serach users....' className='w-full  border border-gray-300 rounded p-2 pl-10' />
        </div>
      </div>
      <table className='min-w-full bg-gray-200 rounded shadow-sm mt-10'>
        <thead className='bg-amber-950 text-white'>
          <tr >
            <th className='px-6 py-3 text-left'>Name</th>
            <th className='px-6 py-3 text-left'>Email</th>
            <th className='px-6 py-3 text-left'>Role</th>
            <th className='px-6 py-3 text-left'>Joined</th>
            <th className='px-6 py-3 text-left'>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr className='border-b border-gray-500'>
            <td className='px-6 py-3'>Michael Wheeler</td>
            <td className='px-6 py-3'>mike@gmail.com</td>
            <td className='px-6 py-3'>User</td>
            <td className='px-6 py-3'>11/10/2025</td>
            <td  className='px-6 py-3'>:</td>
          </tr>
            <tr className='border-b border-gray-500'>
            <td className='px-6 py-3'>Jane Hopper</td>
            <td className='px-6 py-3'>jane@gmail.com</td>
            <td className='px-6 py-3'>User</td>
            <td className='px-6 py-3'>15/10/2025</td>
            <td  className='px-6 py-3'>:</td>
          </tr>
            <tr >
            <td className='px-6 py-3'>Nancy Wheeler</td>
            <td className='px-6 py-3'>nancy@gmail.com</td>
            <td className='px-6 py-3'>User</td>
            <td className='px-6 py-3'>1/12/2025</td>
            <td  className='px-6 py-3'>:</td>
          </tr>
          
        </tbody>
      </table>
    </>
  )
}

export default UserControl