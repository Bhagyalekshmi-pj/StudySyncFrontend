import { faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { getMyCoursesAPI } from '../../services/allApi'
import { useNavigate } from 'react-router-dom'

const MyCourses = () => {
    const navigate = useNavigate()
    const [myCourses, setMyCourses] = useState([])
    useEffect(() => {
        const fetchMyCourses = async () => {
            const token = localStorage.getItem("token")

            const reqHeader = {
                "Authorization": `Bearer ${token}`
            }
            // api call
            const result = await getMyCoursesAPI(reqHeader)
            if(result.status == 200){
                setMyCourses(result.data)
            }
        }
    fetchMyCourses()
    }, [])
    return (
        <div className='px-6 md:px-12 py-6'>
            <h1 className='font-semibold text-3xl text-amber-950 my-5'>My Courses</h1>

            {
                myCourses.length > 0 ? (
                    myCourses.map((course) => (
                        <div key={course._id} className='w-full bg-gray-200 rounded p-6 mt-8 relative'>

                            <h1 className='font-semibold text-2xl'>{course.title}</h1>
                            <p className='text-sm text-gray-700 mb-4'>{course.description} </p>
                            <hr className='text-gray-400 mb-4' />
                            <div className='flex flex-wrap items-center gap-6 text-sm text-gray-700'>
                                <p><span className='font-medium'>Level:</span>{course.level}</p>
                                <p><span className='font-medium'>Duration:</span>{course.duration}</p>
                                <p className='text-green-900'><FontAwesomeIcon icon={faStar} /><span>{course.rating}</span></p>
                            </div>
                            <button onClick={()=>navigate(`/course-content/${course._id}`)} className='bg-amber-950 p-2 text-white rounded-lg my-5'>Go to course</button>
                        </div>
                    ))
                ) : (
                    <p className='text-center text-gray-700'>You haven't enrolled in any courses yet..</p>
                )
            }
        </div>
    )
}

export default MyCourses