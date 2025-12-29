import React from 'react'

const Footer = () => {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center px-4 md:px-10 py-10">
        <div>
          <div className='flex justify-center gap-3 '>
            <img src="https://toppng.com/uploads/preview/open-book-icon-png-download-book-black-and-white-11563256975aruucvosij.png" alt="" style={{ height: '25px', width: '25px' }} className='mt-1' />
            <h1 className=' text-2xl md:text-3xl text-amber-950 font-semibold '>StudySync</h1>
          </div>
          <p className='mt-3 max-w-xs mx-auto text-base md:text-lg'>Empowering students through collaborative learning and structured academic planning</p>
        </div>
        <div >
          <h1 className='font-semibold text-amber-950 mb-3'>Product</h1>
          <p className='mb-2'>Features</p>
          <p className='mb-2'>Pricing</p>
          <p>Security</p>
        </div>
        <div>
          <h1 className='font-semibold text-amber-950 mb-3'>Resources</h1>
          <p className='mb-2'>Documentation</p>
          <p className='mb-2'>help center</p>
          <p>Community</p>

        </div>
        <div>
          <h1 className='font-semibold text-amber-950 mb-3'>Company</h1>
          <p className='mb-2'>About</p>
          <p className='mb-2'>Blog</p>
          <p>Contact</p>

        </div>
      </div>
    </>
  )
}

export default Footer