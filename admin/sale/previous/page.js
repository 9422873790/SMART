
import Nav from '@/Components/Nav/Nav'
import Detail from '@/Components/Sales/Previous/Detail'
import Sidebar from '@/Components/Sidebar'
import React from 'react'

const page = () => {
  return (
<>   <Nav/>
    <div className="flex mt-14 w-full relative overflow-hidden" style={{height:"calc(100vh - 7vh)"}}>
        {/* <Sidebar/> */}
<Detail/>
 
    </div>
</>
  )
}

export default page