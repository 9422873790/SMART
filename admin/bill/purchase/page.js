import PurchaseBills from '@/Components/Bills/PurchaseBill'
import SalesBills from '@/Components/Bills/SalesBills'
import Nav from '@/Components/Nav/Nav'
import Sidebar from '@/Components/Sidebar'
import React from 'react'

const page = () => {
  return (
    <>
    <Nav/>
    <div className="flex mt-14 w-full" style={{height:"calc(100vh - 7vh)"}}>
      {/* <Sidebar/> */}
      <PurchaseBills/>
    </div>
    </>
  )
}

export default page