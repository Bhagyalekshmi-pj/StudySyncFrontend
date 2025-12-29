import React from 'react'
import UserSidebar from './Components/UserSidebar'
import UserNavbar from './Components/UserNavbar'
import { Outlet } from 'react-router-dom'

const UserLayout = () => {
    return (
        <div>
            <div className='flex'><UserSidebar />
                <div className='flex-1'><UserNavbar />
                    <div className='ml-64 mt-20 p-5'>
                        <Outlet />
                    </div>
                </div>

            </div>

        </div>
    )
}

export default UserLayout