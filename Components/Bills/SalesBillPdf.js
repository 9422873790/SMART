"use client";
import React, { useEffect, useRef } from "react";
import { useState } from "react";
import { usePDF } from "react-to-pdf";

import { Button } from "@mui/material";
import TotalTable from "../Sales/TotalTable";
const SalesBillPdf = ({selectedCustomer,medicines,setactive}) => {
  const { toPDF, targetRef } = usePDF({ filename: "page.pdf" });
  const button = useRef(null);
  const [date, setdate] = useState("");

  useEffect(() => {
    // if (active) {
    //   button.click();
    // }

    setdate(Date.now());
  }, []);

  return (
    <>
      <div className="flex flex-col items-center pt-8 justify-center w-[70vw]">
        <Button variant="contained" onClick={()=>setactive(false)} className="absolute bg-blue-600 top-10 right-10"><i className="ri-arrow-left-line"></i></Button>
        <div ref={targetRef} className="h-screen w-full gap-2 flex flex-col items-center justify-center">
        <div className="flex w-full items-start justify-center gap-8">
              <div className="w-[40%] text-xl border-2 rounded-xl gap-3 p-4 mt-4 flex flex-col flex-wrap items-start justify-start">
                <h1 className="p-3 font-semibold text-3xl w-full  text-left mt-auto">
                  Customer Details
                </h1>
                <div className="flex flex-col items-start justify-center gap-0  w-full ">
                  <h1 >To,</h1>
                  <h1>{selectedCustomer?.name}</h1>
          
                </div>
                <div className="flex flex-col items-start justify-center gap-0  w-full ">
                  <h3 className="text-lg">From Doctor</h3>
                  <h3 className="text-lg">{selectedCustomer?.doctorName}</h3>
                </div>
            
                <div className="flex flex-col items-start justify-center gap-0  w-full ">
                  <h1 className="text-lg" >Category</h1>
                 <h3 className="text-lg" >{selectedCustomer?.category}</h3>
                </div>
                <div className="flex  items-start justify-start gap-1  w-full ">
                {selectedCustomer?.landmark},{selectedCustomer?.door},{selectedCustomer?.street},{selectedCustomer?.city}
                </div>
             
              </div>
              <div className="w-[30%] border-2 rounded-xl gap-3 p-4 mt-4 flex flex-col flex-wrap items-start justify-start">
                <h1 className="p-3 text-2xl w-full  text-center mt-auto">
                  Shipping Details
                </h1>
                {selectedCustomer?.shippingDetails?.map((dets, indx) => (
                  <>
                    <div className="flex flex-col items-start justify-center gap-0  w-full  ">
                      <h1>Name</h1>
                      <h1>{dets?.name}</h1>
                
                    </div>
                    <div className="flex flex-col items-start justify-center gap-0  w-full  ">
                      <h1>{dets?.city},{dets?.door},{dets?.landmark},{dets?.street},{dets?.state}</h1>
                   
                    </div>
                    <div className="flex flex-col items-start justify-center gap-0  w-full  ">
                      <h1>Pin Code</h1>
                      <h1>{dets?.pinCode}</h1>
                     
                    </div>
                
                    <div className="flex flex-col items-start justify-center gap-0  w-full  ">
                      <h1>Phone no.</h1>
                      <h1>{dets?.phone}</h1>
                    
                    </div>
                  </>
                ))}
              </div>
            </div>
         <h1 className="text-left text-xl mt-4 w-[70%]">Invoice No. - {date} </h1>   
        <TotalTable data={medicines} />

        </div>
        <button onClick={() => toPDF()} ref={button} className="mx-auto">
        <div className="div flex items-center justify-center p-6 px-24 gap-2 text-lg font-semibold text-blue-400 cursor-pointer border-dashed border-2 border-blue-300 bg-blue-100">
       <i className="ri-upload-cloud-2-line"></i>
     Save & Print Bill
       </div>
        </button>
      </div>
    </>
  );
};

export default SalesBillPdf;
