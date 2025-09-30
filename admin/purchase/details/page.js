import PurchaseBatch from '@/Components/Batch/PurchaseBatch'
import Nav from '@/Components/Nav/Nav'
import React from 'react'

const page = () => {
  return (
    <>
    {" "}
    <Nav />
    <div
      className="flex  w-full relative"
      style={{ height: "calc(100vh - 2vh)" }}
    >
      {/* <Sidebar /> */}
      <PurchaseBatch/>
    </div>
  </>
  )
}

export default page