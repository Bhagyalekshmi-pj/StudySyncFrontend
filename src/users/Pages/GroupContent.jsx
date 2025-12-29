import React, { useEffect, useState } from 'react'
import { addGroupNotesAPI, getGroupByIdAPI } from '../../services/allApi'
import { useParams } from 'react-router-dom'
import Chats from './Chats'

const GroupContent = () => {
    const { id } = useParams()
    const [group, setGroup] = useState(null)
    const [title, setTitle] = useState("")
    const [fileUrl, setFileUrl] = useState("")
    const token = localStorage.getItem("token")

    const reqHeader = {
        "Authorization": `Bearer ${token}`
    }
    useEffect(() => {
        const fetchGroup = async () => {
            const result = await getGroupByIdAPI(id, reqHeader)
            if (result.status == 200) {
                setGroup(result.data)
            }
        }
        fetchGroup()
    }, [id])

    const handleUpload = async () => {
        if (!title || !fileUrl) {
            alert("All fields are required")
            return
        }
        const formData = new FormData()
        formData.append("title", title)
        formData.append("file", fileUrl)
        const result = await addGroupNotesAPI(id, formData, reqHeader)
        if (result.status == 200) {
            alert("Notes added")
            setTitle("")
            setFileUrl("")

            const updated = await getGroupByIdAPI(id, reqHeader)
            if (updated.status == 200) {
                setGroup(updated.data)
            }
        }
    }




    if (!group) {
        return <p>Loading....</p>
    }
    return (
        <>

            <div className='px-10  my-10'>
                <h1 className='font-semibold text-2xl'>{group.name}</h1>

                <p className=' mt-2 '>{group.description}</p>
                <hr className='my-6' />
                <h2 className='font-semibold text-xl'>Upload Notes</h2>
                <input value={title} onChange={(e) => setTitle(e.target.value)} className='w-full mt-2 bg-gray-300 p-2 rounded' type="text" placeholder='Enter title...' />
                <input onChange={(e) => setFileUrl(e.target.files[0])} accept='.pdf' className='w-full mt-2 bg-gray-300 p-2 rounded' type="file" placeholder='Enter file url...' />
                <button onClick={handleUpload} className='bg-amber-950 text-white p-3  rounded hover:bg-black mt-4'>Upload Notes</button>
                <hr className='my-6' />
                <h2 className='font-semibold text-xl'>Shared Notes</h2>
                {(!group.notes || group.notes.length == 0) && <p>No notes yet...</p>}


                {group.notes.map((note, index) => (
                    <div key={index} className='p-3 mt-3 rounded bg-gray-300'>
                        <p className=' mt-2 mb-2 '>{note.title}</p>
                        <a href={note.fileUrl} target='_blank' className='bg-amber-950 text-white text-sm rounded p-1'>View file</a>
                    </div>
                ))}
            </div>
                            <Chats groupId={id} />


        </>
    )
}

export default GroupContent