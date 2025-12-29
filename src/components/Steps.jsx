import React from 'react'

const Steps = () => {
    return (
        <>
            <div className=' py-10  mb-10'>
                <h1 className='text-center font-semibold text-3xl md:text-4xl mt-10'>Simple, Structured, Successful</h1>
                <p className='text-center mt-3 px-4 md:px-0'>Get started in three straightforward steps and  transform your study experience</p>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6 md:px-16 lg:px-24'>
                <div className='text-center max-w-xs mx-auto'>
                    <div className='bg-amber-900 rounded-full h-20 w-20 flex justify-center items-center text-white font-semibold text-3xl mx-auto'>
                        1
                    </div>
                    <h2 className='text-xl mt-4 mb-2'>Create or Join Groups</h2>
                    <p>Form study groups with classmates or join existing groups aligned with your academic intrests</p>
                </div>
                 <div className='text-center max-w-xs mx-auto'>
                    <div className='bg-green-900  rounded-full h-20 w-20 flex justify-center items-center text-white font-semibold text-3xl mx-auto'>
                        2
                    </div>
                    <h2 className='text-xl mt-4 mb-2'>Plan and Organize</h2>
                    <p>Set study goals,create task schedules,share notes and organize learning materials collaboratively</p>
                </div>
                 <div className='text-center max-w-xs mx-auto'>
                    <div className='bg-blue-700 rounded-full h-20 w-20 flex justify-center items-center text-white font-semibold text-3xl mx-auto'>
                        3
                    </div>
                    <h2 className='text-xl mt-4 mb-2'>Track Progress</h2>
                    <p>Monitor your academic progress through detailed analytics and achieve your goals together </p>
                </div>
            </div>
        </>
    )
}

export default Steps