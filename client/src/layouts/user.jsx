import React from 'react'
import { UserFooter, UserHeader } from '../components'
import { Outlet } from 'react-router-dom'

const UserLayout = () => {
    return (
        <div className='bg-light min-h-screen'> 
            <UserHeader />
            <Outlet />
            {/* <UserFooter /> */}
        </div>
    )
}

export default UserLayout