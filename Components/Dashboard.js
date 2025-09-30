import React from "react";
import Chart from "./Chart";
import PieChart1 from "./PieChart1";
import { Divider } from "@mui/material";
import ChartComponent from "./Dashboard/Table";
import ChartValuesFormattingExample from "./Dashboard/Table";
import DonutChart from "./Dashboard/DonutChart";
import HorizontalBarChart from "./Dashboard/HorizontalChart";
import ProgressTable from "./Dashboard/ProgressTable";
import BigTable from "./Dashboard/BigTable";
import Link from "next/link";

const Dashboard = () => {
  return (
    //     <div className="w-full h-full flex flex-col">
    // <div className="grid grid-cols-4 grid-row-1 h-[30vh] p-3 py-6  gap-4">
    // <div className="w-full bg-[#e76357] relative h-full rounded-2xl text-xl text-white flex flex-col items-center justify-center font-medium gap-3">
    //     <h1>TOTAL CUSTOMERS</h1>
    //     <h1 className='font-extrabold text-3xl'>18</h1>
    //     <h1 className='text-lg font-medium'>Total Customers Servedd</h1>
    //     {/* <img src="/groupuser.png" className='h-full w-1/2 object-cover absolute top-0 right-0' alt="" /> */}
    // </div>
    // <div className="w-full bg-[#26b7e6] relative h-full rounded-2xl text-xl text-white flex flex-col items-center justify-center font-medium gap-3">
    //     <h1>TOTAL CUSTOMERS</h1>
    //     <h1 className='font-extrabold text-3xl'>18</h1>
    //     <h1 className='text-lg font-medium'>Total Customers Servedd</h1>
    //     {/* <img src="/groupuser.png" className='h-full w-1/2 object-cover absolute top-0 right-0' alt="" /> */}
    // </div>
    // <div className="w-full bg-[#7063bb] relative h-full rounded-2xl text-xl text-white flex flex-col items-center justify-center font-medium gap-3">
    //     <h1>TOTAL CUSTOMERS</h1>
    //     <h1 className='font-extrabold text-3xl'>18</h1>
    //     <h1 className='text-lg font-medium'>Total Customers Servedd</h1>
    //     {/* <img src="/groupuser.png" className='h-full w-1/2 object-cover absolute top-0 right-0' alt="" /> */}
    // </div>
    // <div className="w-full bg-[#22a7ae] relative h-full rounded-2xl text-xl text-white flex flex-col items-center justify-center font-medium gap-3">
    //     <h1>TOTAL CUSTOMERS</h1>
    //     <h1 className='font-extrabold text-3xl'>18</h1>
    //     <h1 className='text-lg font-medium'>Total Customers Servedd</h1>
    //     {/* <img src="/groupuser.png" className='h-full w-1/2 object-cover absolute top-0 right-0' alt="" /> */}
    // </div>

    // </div>
    // {/* <div className="w-full flex py-6 px-2">
    //     <div className="w-1/2 h-fit">

    //     <Chart/>
    //     </div>
    //     <PieChart1/>
    // </div> */}

    //     </div>
    <>
      <div className="w-full h-fit p-6 px-12bg-white">
    
       <div className="w-full  flex items-start gap-2 justify-start flex-col">
          <h1 className="text-3xl font-medium ">Dashboard</h1>
          <h3 className="text-xl">Welcome back, Lucy! We've missed you. 👋</h3>
        </div>
      
        <hr className="w-full mt-4 h-4" />
        <div className="flex w-full p-4">
          <div className="grid grid-cols-2 grid-rows-2 place-content-center place-items-center gap-4  w-[40%]">
            <div className="w-full text-[#376fd0] items-start  justify-center px-6 gap-4 rounded-lg h-[18vh] bg-[#dee7f5] flex flex-col">
              <h2 className="text-xl">Visitors</h2>
              <h1 className="text-2xl">24.532</h1>
              <div className="flex gap-2">
                <div className="bg-[rgba(76,175,80,0.1)] text-[#4caf50]">
                  +14%
                </div>
                <h5>Since Last Week</h5>
              </div>
            </div>
            <div className="w-full text-[#376fd0] items-start  justify-center px-6 gap-4 rounded-lg h-[18vh] bg-[#dee7f5] flex flex-col">
              <h2 className="text-xl">Visitors</h2>
              <h1 className="text-2xl">24.532</h1>
              <div className="flex gap-2">
                <div className="bg-[rgba(76,175,80,0.1)] text-[#4caf50]">
                  +14%
                </div>
                <h5>Since Last Week</h5>
              </div>
            </div>
            <div className="w-full text-[#376fd0] items-start  justify-center px-6 gap-4 rounded-lg h-[18vh] bg-[#dee7f5] flex flex-col">
              <h2 className="text-xl">Visitors</h2>
              <h1 className="text-2xl">24.532</h1>
              <div className="flex gap-2">
                <div className="bg-[rgba(76,175,80,0.1)] text-[#4caf50]">
                  +14%
                </div>
                <h5>Since Last Week</h5>
              </div>
            </div>
            <div className="w-full text-[#376fd0] items-start  justify-center px-6 gap-4 rounded-lg h-[18vh] bg-[#dee7f5] flex flex-col">
              <h2 className="text-xl">Visitors</h2>
              <h1 className="text-2xl">24.532</h1>
              <div className="flex gap-2">
                <div className="bg-[rgba(76,175,80,0.1)] text-[#4caf50]">
                  +14%
                </div>
                <h5>Since Last Week</h5>
              </div>
            </div>
          </div>

          <div className="w-[60%] h-full px-14">
            {/* <ChartValuesFormattingExample /> */}
            <HorizontalBarChart/>
          </div>
        </div>
        <div className="w-full flex justify-between px-4 py-4 gap-8">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3733223.4919059603!2d78.42099679999998!3d23.970125000000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39667381d35aea05%3A0xe0106b0d4e701c1e!2sMadhya%20Pradesh!5e0!3m2!1sen!2sin!4v1697442017314!5m2!1sen!2sin"
           
            className="rounded-2xl h-[40vh] w-1/2  border-2 shadow-md"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
          <DonutChart/>
        </div>
        <div className="w-full flex items-center justify-between gap-8 p-4">
         <ProgressTable/>
         <BigTable/>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
