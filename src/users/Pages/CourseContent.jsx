import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getCourseContentAPI } from '../../services/allApi'

const CourseContent = () => {
    const { courseId } = useParams()
    const [lessons, setLessons] = useState([])

    useEffect(() => {
        const fetchContent = async () => {

            const token = localStorage.getItem("token")

            const reqHeader = {
                "Authorization": `Bearer ${token}`
            }

            const result = await getCourseContentAPI(courseId,reqHeader)
            if(result.status == 200){
                setLessons(result.data.lessons)
            }

        }
        fetchContent()
    }, [courseId])
    return (
        <>
            <div className='px-6 md:px-12 py-6'>
                <h1 className='font-semibold text-3xl text-amber-950 my-5'> Course Content</h1>

                {
                    lessons.length > 0 ? (
                        lessons.map((lesson) => (
                            <div key={lesson._id} className='w-full bg-gray-200 rounded p-6 mt-8 '>

                                <h1 className='font-semibold text-2xl'>{lesson.title}</h1>
                                <p><span className='font-medium'>Duration:</span>{lesson.duration}</p>
                                <video controls type="video/mp4" src={lesson.videoUrl} title={lesson.title} className='w-full mt-4 rounded' ></video>
                            </div>
                        ))
                    ) : (
                        <p className='text-center text-gray-700'>No content available...</p>
                    )
                }
            </div>
        </>
    )
}

export default CourseContent