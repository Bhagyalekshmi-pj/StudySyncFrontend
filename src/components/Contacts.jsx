import { faEnvelope, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

const Contacts = () => {
  return (
    <>
      <div className='text-center mb-10 px-4 md:px-10'> <h2 className='text-4xl font-semibold'>Contact Us</h2></div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-10 px-4 md:px-10'>
        <div className='mx-auto py-2'>
          <p className='max-w-sm mb-10'>Have questions, feedback, or want to collaborate with us?
            Reach out anytime...we’d love to hear from you!
          </p>
          <div className='flex gap-2'>
            <FontAwesomeIcon icon={faEnvelope} className='mt-1' />
            <p className='mb-3'>studysync@gmail.com</p>
          </div>
          <div className='flex gap-2'>
            <FontAwesomeIcon icon={faLocationDot} className='mt-1' />
            <p className='mb-3'>StudySync ,Summer Suite Lake 789543 </p>
          </div>
          <div className='flex gap-2'>
            <FontAwesomeIcon icon={faPhone} className='mt-1' />
            <p>+91 7654786756</p>
          </div>
        </div>
        <div className='flex flex-col items-start'>
          <input type="text" placeholder='Name' className='shadow border border-gray-300 w-full md:w-1/2 mb-5 p-2 rounded' />
          <input type="text" placeholder='Email ID' className='shadow border border-gray-300 w-full md:w-1/2 mb-5 p-2 rounded' />
          <textarea name="" id="" placeholder='Message' className='shadow border border-gray-300 w-full mb-5 md:w-1/2 p-2 rounded'></textarea>
          <button className='bg-amber-950 text-white w-full md:w-1/2 p-3 mt-5 rounded hover:bg-black'>Submit</button>
        </div>

      </div>
    </>
  )
}

export default Contacts