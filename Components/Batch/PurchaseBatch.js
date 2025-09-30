"use client";
import { getStock } from '@/Store/Action/Sales';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';

const PurchaseBatch = () => {
    const [selectedMedicine, setselectedMedicine] = useState([]);
    const {stocks} = useSelector((state)=>state.AuthReducer);
    const [stockData, setstockData] = useState([])
    console.log(stocks);
    const dispatch = useDispatch();
    useEffect(() => {
    dispatch(getStock());
    }, [])
    const consolidatedData = {};
    const individualData = [];
    
    useEffect(() => {
      stocks?.forEach((batch) => {
        batch.medicine.forEach((medicine) => {
          const { itemName, stock, kom } = medicine;
          const key = `${itemName}_${kom}`;
    
          if (!consolidatedData[key]) {
            consolidatedData[key] = { itemName, kom, totalStock: 0, batch: batch.batch };
          }
    
          consolidatedData[key].totalStock += parseInt(stock);
    
          if (individualData.findIndex(entry => entry.itemName === itemName && entry.kom === kom) === -1) {
            individualData.push({ itemName, kom, stock, batch: batch.batch });
          }
        });
      });
    
      const consolidatedArray = Object.values(consolidatedData);
    
      console.log("Consolidated Data:");
      console.table(consolidatedArray);
    
      console.log("Individual Data:");
      console.table(individualData);
    
      const finalData = [...consolidatedArray, ...individualData];
      console.table(finalData)
      setstockData(consolidatedArray);
    }, [stocks]);

  return (
    <div className="w-full pb-20 bg-white">
    <table className="table rounded-none">
      {/* head */}
      <thead>
        <tr className="text-blue-800  opacity-100 text-sm">
          <th></th>
          <th
            className="font-semibold"
            // onClick={() => handleSort("itemName")}
          >
            Medicine Name{" "}
          </th>

          <th className="font-semibold" >
            Stock{" "}
          </th>
         
          <th
            className="font-semibold"

          >
            Kom{" "}
          </th>
          <th className="font-semibold" >
            Batch
          </th>
       
        </tr>
      </thead>
      <tbody>
        {stockData?.map((dets, index) => (
          <tr
            key={index}
            className="shadow-sm cursor-pointer  hover:bg-blue-500 hover:text-white duration-100 ease-in-out"
            id="tr"
   
          >
            <td className="w-fit h-fit">
              <div className="tooltip  tooltip-right" data-tip="Remove">
              <i
                className="ri-close-circle-fill text-2xl"
                id="i"
                // onClick={()=>handleRemove(index)}
              ></i>
              </div>
            
            </td>
            <td>
              <div className="flex items-center ">
                <div>
                  <div className="font-bold">{dets?.itemName}</div>
                </div>
              </div>
            </td>
            <td>{dets.totalStock}</td>
            <td>{dets.kom}</td>
            <td className="bg-blue-200">{dets?.batch}</td>
          </tr>
        ))}
        {/* {searchData && searchData.length > 0 ? (
          <>
            {searchData?.map((dets, index) => (
              <tr
                key={index}
                className="shadow-sm cursor-pointer hover:bg-blue-500 hover:text-white duration-100 ease-in-out"
                id="tr"
              >
                <td>
                  <div className="flex items-center ">
                    <div>
                      <div className="font-bold">{dets?.itemName}</div>
                      
                    </div>
                  </div>
                </td>
                <td>{dets?.mrp}</td>
                <td>{dets.stock}</td>
                <td>{dets?.kom}</td>
                <td>{dets?.expire}</td>
                <td>
                  <i
                    onClick={() => {
                      document.getElementById("my_modal_3").showModal(),
                        setedit(index);
                    }}
                    className="ri-pencil-line"
                    id="i"
                  ></i>
                </td>
              </tr>
            ))}
          </>
        ) : searching !== "" && searchData?.length === 0 ? (
          <h1 className="font-semibold text-2xl w-full p-4 text-center">
            No Medicine with this name
          </h1>
        ) : (
          <>
            {sortedData?.map((dets, index) => (
              <tr
                key={index}
                className="shadow-sm cursor-pointer hover:bg-blue-500 hover:text-white duration-100 ease-in-out"
                id="tr"
              >
                <td>
                  <div className="flex items-center ">
                    <div>
                      <div className="font-bold">{dets?.itemName}</div>
                      
                    </div>
                  </div>
                </td>
                <td>{dets?.mrp}</td>
                <td>{dets.stock}</td>
                <td>{dets?.kom}</td>
                <td>{dets?.expire}</td>
                <td>
                  <i
                    onClick={() => {
                      document.getElementById("my_modal_3").showModal(),
                        setedit(index);
                    }}
                    className="ri-pencil-line"
                    id="i"
                  ></i>
                </td>
              </tr>
            ))}
          </>
        )} */}
      </tbody>
    </table>
  </div>
  )
}

export default PurchaseBatch