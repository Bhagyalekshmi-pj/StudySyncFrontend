import React from 'react'
import Adminsidebar from './Components/Adminsidebar'
import Adminnavbar from './Components/Adminnavbar'
import { Outlet } from 'react-router-dom'

const Adminlayout = () => {
  return (
    <>
      <div>
            <div className='flex'><Adminsidebar />
                <div className='flex-1'><Adminnavbar />
                    <div className='ml-64 mt-20 p-5'>
                        <Outlet />
                    </div>
                </div>

            </div>

        </div>
    </>
  )
}

export default Adminlayout