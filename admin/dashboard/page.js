"use client"
import Dashboard from '@/Components/Dashboard'
import Nav from '@/Components/Nav/Nav'
import Sidebar from '@/Components/Sidebar'
import { signoutadmin } from '@/Store/Action/Auth'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useDispatch } from 'react-redux'

const page = () => {
  const dispatch = useDispatch();
  const router = useRouter()
  const handelLogout = ()=>{
    dispatch(signoutadmin())
    router.push("/admin/Auth")
  }
  return (
<>
    
<Nav/>
<div className="flex mt-14 w-full  relative" style={{height:"calc(100vh - 7vh)"}}>
  {/* <button onClick={handelLogout}>Logout</button> */}
  {/* <Sidebar/> */}
  <Dashboard/>
</div>
</>
  )
}

export default page