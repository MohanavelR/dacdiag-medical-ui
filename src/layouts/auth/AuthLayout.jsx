import React from 'react'
import { Outlet } from 'react-router-dom'


const AuthLayout = () => {
  return (
    <div className="p-8">
        <Outlet/>
    </div>
  )
}

export default AuthLayout
