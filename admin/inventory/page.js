"use client";
import Inventory from '@/Components/Inventory/Inventory';
import Nav from '@/Components/Nav/Nav'
import Sidebar from '@/Components/Sidebar'
import React from 'react'

const page = () => {
  return (
    <>
    <Nav/>
    <div className="flex w-full" style={{height:"calc(100vh - 7vh)"}}>
      {/* <Sidebar/> */}
      <Inventory/>
    </div>
    </>
  )
}

export default page