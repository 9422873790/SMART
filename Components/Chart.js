"use client"
import React from 'react'
import { LineChart } from '@mui/x-charts/LineChart';
const Chart = () => {
  return (
   <>
   <div className="flex relative flex-col items-center h-full w-full gap-2 justify-center">
   <h1 className='text-2xl absolute top-0'>Monthly Sales</h1>
   <h3 className='absolute top-10'>Monthly Sales Performance</h3>
<h3 className='absolute text-sm -left-10 -rotate-90'>Sales Depth (HC)</h3>
<LineChart
xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
series={[
  {
    data: [2, 5.5, 2, 8.5, 1.5, 5],
  },
]}
className='w-full shrink-'
height={300}

/>
<h4>Sales</h4>
   </div>
  
   </>
  )
}

export default Chart