import { faCalendarDays, faChartSimple, faFile, faRibbon, faShareFromSquare, faUserGroup } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

const Features = () => {
    return (
        <>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-6 px-6 py-10 text-center bg-amber-950'>
                <div className='p-4'>
                    <p className='text-white text-4xl md:text-5xl font-semibold'> 10K +</p>
                    <h3 className='text-white mt-2 text-sm md:text-base'>Active Students</h3>
                </div>
                <div className='p-4'>
                    <p className='text-white  text-4xl md:text-5xl font-semibold'> 2.5K +</p>
                    <h3 className='text-white mt-2 text-sm md:text-base '>Study Groups</h3>

                </div>
                <div className='p-4'>
                    <p className='text-white  text-4xl md:text-5xl font-semibold'>50K +</p>
                    <h3 className='text-white text-sm md:text-base mt-2'>Tasks Completed</h3>

                </div>
                <div className='p-4'>
                    <p className='text-white  text-4xl md:text-5xl font-semibold'> 98%</p>
                    <h3 className='text-white text-sm md:text-base mt-2'>Satisfaction Rate</h3>

                </div>
            </div>
            <div className=' py-10 px-6'>
                <h1 className='text-center font-semibold text-3xl md:text-4xl'>Comprehensive Academic Collaboration Suite</h1>
                <p className='text-center mt-3 text-sm md:text-base mx-w-2xl mx-auto'>Every tool you need to organize,collaborate and excel in your academic journey,integrated into a single professional platform</p>
            </div>

          
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6  py-10 md:px-16 '>
                    <div className="bg-white border border-gray-300  p-6 rounded  text-center shadow-xl hover:border-amber-950">
                        <FontAwesomeIcon icon={faUserGroup} className=' mb-3  text-amber-900 text-3xl' />
                        <h2 className=' font-semibold text-xl'>Collaborative study groups</h2>
                        <p className='mt-4 '>Form dedicated study groups with peers,organize sessions and maintain consistent academic engagement through structural collaboration</p>
                    </div>
                    <div className="bg-white border border-gray-300  p-6 rounded  text-center shadow-xl hover:border-amber-950">
                        <FontAwesomeIcon icon={faCalendarDays} className=' mb-3 text-amber-900 text-3xl' />
                        <h2 className=' font-semibold text-xl'>Intelligent Task Planning</h2>
                        <p className='mt-4'>Create comprehensive study schedules with deadline tracking,priority management and visual calendar integration for optimal time management</p>
                    </div>
                    <div className="bg-white border border-gray-300  p-6 rounded text-center shadow-xl hover:border-amber-950">
                        <FontAwesomeIcon icon={faShareFromSquare} className=' mb-3  text-amber-900 text-3xl' />
                        <h2 className=' font-semibold text-xl'>Shared Knowledge Repository</h2>
                        <p className='mt-4 '>Build collaborative notes collection with rich text-formatting,organized resource libraries and seamless material sharing across your study group</p>
                    </div>
              
              
                    <div className="bg-white border border-gray-300  p-6 rounded  text-center shadow-xl hover:border-amber-950">
                        <FontAwesomeIcon icon={faFile} className=' mb-3  text-amber-900 text-3xl'  />
                        <h2 className=' font-semibold text-xl'>Real-Time Communication</h2>
                        <p className='mt-4'>Engage in instant group discussions ,coordinate study sessions and maintain continuous academic dialogue with integrated chat functionality</p>
                    </div>
                    <div className="bg-white border border-gray-300  p-6 rounded shadow-xl text-center hover:border-amber-950">
                        <FontAwesomeIcon icon={faChartSimple} className=' mb-3 text-amber-900 text-3xl'/>
                        <h2 className=' font-semibold text-xl'>Progress Analytics</h2>
                        <p className='mt-4 '>Track academic performance through comprehensive dashboards,visualize task completion matrix and gain insights into study patterns</p>
                    </div>
                    <div className="bg-white border border-gray-300  p-6 rounded shadow-xl text-center hover:border-amber-950">
                        <FontAwesomeIcon icon={faRibbon} className=' mb-3 text-amber-900 text-3xl' />
                        <h2 className=' font-semibold text-xl'>Achievement System</h2>
                        <p className='mt-4 '>Earn recognition for consistent participation,task completion milestones and collaborative contribution to motivate sustained engagement</p>
                    </div>
                </div>
        </>


    )
}

export default Features