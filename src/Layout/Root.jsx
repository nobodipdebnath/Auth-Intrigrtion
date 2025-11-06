import React from 'react'
import { Navbar } from '../components/Navbar/Navbar'
import { Outlet } from 'react-router'

export const Root = () => {
  return (
    <div>
        <Navbar></Navbar>
        <Outlet></Outlet>
    </div>
  )
}
