import React, { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllGroupsAPI } from '../../services/allApi'

const StudyGroups = () => {
    const [groups, setGroups] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        const fetchGroups = async () => {
            const token = localStorage.getItem("token")
            const reqHeader = {
                "Authorization": `Bearer ${token}`
            }
            const result = await getAllGroupsAPI(reqHeader)
            if (result.status == 200) {
                setGroups(result.data)
            }
        }
        fetchGroups()
    }, [])
    return (
        <>
            <div className='px-10 mt-6'>
                <h1 className='text-3xl font-semibold text-amber-950'>Study Groups</h1>
                <p className='mt-3'>Browse and join collaborative learning communities</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                    {groups.map(group => (
                        <div key={group._id} onClick={() => navigate(`/user/group/${group._id}`)} className=' p-8 shadow rounded bg-gray-200 text-amber-950'>
                            <h2 className='font-semibold text-2xl text-amber-950 '>{group.name}</h2>
                            <p className=' mt-2 '>{group.description}</p>
                            <p className='mt-4 text-sm  text-black'>Members: {group.members ? group.members.length : 0}</p>

                        </div>
                    ))}
                </div>
            </div>

        </>
    )
}

export default StudyGroups