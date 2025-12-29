import React, { useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import { createGroupAPI } from '../../services/allApi'

const GroupControl = () => {
  const [groupData,setgroupData] = useState({
    name:"",
    description:""
  })

  const handleCreate = async()=>{
    if(!groupData.name || !groupData.description){
      toast.warning("Fill all fields")
      return
    }
    const token = localStorage.getItem("token")
        const reqHeader = {
          "authorization": `Bearer ${token}`
        }

        const result = await createGroupAPI(groupData,reqHeader)
        if(result.status == 200){
          toast.success("Group created successfully...")
          setgroupData({ name:"" ,description:""})
        }
  }


  return (
    <>
      <div className='px-4 md:px-10 mt-6'>
        <h1 className='text-3xl text-amber-950 font-semibold'>Create Study Groups</h1>

        <div className='my-5'>
          <label htmlFor="Study topic">Group Name</label>
          <input value={groupData.name} onChange={(e)=>setgroupData({...groupData,name:e.target.value})} className='w-full bg-gray-300 p-2 rounded' type="text" placeholder='Enter Group name...' />
        </div>
        <div className='my-5'>
          <label htmlFor="Description">Description</label>
          <textarea value={groupData.description} onChange={(e)=>setgroupData({...groupData,description:e.target.value})} className='bg-gray-300 rounded w-full p-2' name="" id="Description"></textarea>
        </div>
           <button onClick={handleCreate}  className='bg-amber-950 text-white p-3  rounded hover:bg-black'>Create Group</button>
      </div>


      <ToastContainer position='top-center' autoClose='2500' />


    </>
  )
}

export default GroupControl