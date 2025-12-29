import { faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { changePasswordAPI, getUserProfileAPI, updateUserProfileAPI } from '../../services/allApi'

const UserProfile = () => {
  const token = localStorage.getItem("token")
  const reqHeader = {
    "Authorization": `Bearer ${token}`
  }
  const [user, setUser] = useState({
    username: "",
    email: "",
    bio: "",
    profile: ""
  })

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: ""
  })

  useEffect(() => {
    if (token) {
      getUserProfileAPI(reqHeader).then(res => {
        setUser(res.data)
      })
    }
  }, [token])

  const handleUpdate = async () => {
    try {
      await updateUserProfileAPI({
        username: user.username,
        bio: user.bio,
        profile: user.profile
      }, reqHeader)
      alert("Profile updated successfully....")
    } catch (err) {
      console.log(err);

    }
  }

  const handleChangePassword = async () => {
    await changePasswordAPI(passwordData, reqHeader)
    alert("password changed successfully....") 
    setPasswordData({ currentPassword: "", newPassword: "" })
  }
  return (
    <>
      <h1 className='text-2xl p-5 font-semibold'>My Profile</h1>

      <div className='grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-6 md:gap-10 px-4 md:px-10'>
        <div className='bg-gray-200 rounded-lg p-5 '>
          <h2 className='text-xl mb-4 font-semibold'>Personal information</h2>
          <label className='block mt-4'>Email</label>
          <input value={user.email} disabled className='bg-white p-2 rounded w-full mt-1' />
          <label className='block mt-4'>User Name</label>
          <input placeholder='Enter your username...' value={user.username} onChange={(e) => setUser({ ...user, username: e.target.value })} className='bg-white p-2 rounded w-full mt-1' />
          <label className='block mt-4'>Bio</label>
          <textarea placeholder='Bio..' value={user.bio} onChange={(e) => setUser({ ...user, bio: e.target.value })} className='bg-white p-2 rounded w-full mt-1 h-24'></textarea>
          <button onClick={handleUpdate} className='bg-amber-950 text-white p-3 rounded mt-4 w-full md:w-auto hover:bg-black'>Save Changes</button>

        </div>

        <div>
          <div className='flex justify-center items-center flex-col bg-gray-200 rounded-lg p-6 mt-6 '>
            <FontAwesomeIcon icon={faUser} className='text-5xl' />
            <h1 className='text-xl font-semibold mt-3'>{user.username}</h1>
            <p className='mt-1 text-gray-600'>{user.bio}</p>
            <button className='bg-amber-950 text-white rounded p-2 mt-3 w-full'>Change photo</button>

          </div>


          <div className='bg-gray-200 rounded-lg p-6  mt-6 '>
            <h1 className='text-xl font-semibold text-center'>Accounts</h1>
            <input type='password' placeholder='Current password...' onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })} className='bg-white p-2 rounded w-full mt-2' />
            <input type='password' placeholder='New password...' onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })} className='bg-white p-2 rounded w-full mt-2' />

            <button onClick={handleChangePassword} className='bg-amber-950 rounded p-2 mt-3 w-full text-white'>Change password</button>

          </div>
        </div>


      </div>
    </>
  )
}

export default UserProfile