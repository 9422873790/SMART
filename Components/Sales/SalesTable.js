"use client";
import { Button, Dialog, DialogContent, DialogContentText, DialogTitle } from "@mui/material";
import Link from "next/link";
import React, { useEffect, useState } from "react";
// import EditDialog from "./EditDialog";
import { useDispatch, useSelector } from "react-redux";
import Pdf from "../Pdf";
import { toast } from "react-toastify";
import { saveBill } from "@/Store/Action/Sales";
import { clearSuccessMsg } from "@/Store/Reducers/AuthReducer";

const SalesTable = ({ data,selectedCustomer,setselectedCustomer,billDate }) => {
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState("asc");
  const [edit, setedit] = useState("");
  const [searching, setsearching] = useState("");
  const [searchData, setsearchData] = useState([]);
  const [selectedMedicine, setselectedMedicine] = useState([]);
const [active, setactive] = useState(false);


  const handleSort = (column) => {
    if (sortColumn === column) {
      // If the same column is clicked, reverse the sorting direction
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      // If a new column is clicked, set it as the new sorting column and set the direction to 'asc'
      setSortColumn(column);
      setSortDirection("asc");
    }
  };
  const dispatch = useDispatch();
  const medicineIds = selectedMedicine?.map((medicine) => medicine._id);

  const handelSave = () => {
    if (selectedMedicine?.length !== 0 && selectedCustomer?.length !== 0) {
      dispatch(saveBill(selectedCustomer?._id, medicineIds));
      setselectedCustomer("");
      setselectedMedicine([]);
    } else if (selectedCustomer?.length === 0) {
      toast.error("Please select the customer");
    } else if (selectedMedicine?.length === 0) {
      toast.error("Please select the medicine");
    }
  };

  // Sort the data based on the sorting criteria
  const sortedData = data
    ? [...data].sort((a, b) => {
        if (sortDirection === "asc") {
          if (sortColumn === "expire") {
            // Convert the date strings to Date objects for proper comparison
            return new Date(a[sortColumn]) - new Date(b[sortColumn]);
          } else {
            // For other columns, perform numeric or string comparison as before
            return a[sortColumn] - b[sortColumn];
          }
        } else {
          if (sortColumn === "expire") {
            // Convert the date strings to Date objects for proper comparison
            return new Date(b[sortColumn]) - new Date(a[sortColumn]);
          } else {
            // For other columns, perform numeric or string comparison as before
            return b[sortColumn] - a[sortColumn];
          }
        }
      })
    : [];

  const handelSearch = (e) => {
    const searchQuery = e.target.value.toLowerCase();
    const filteredItems = sortedData.filter((dets) =>
      dets.itemName.toLowerCase().includes(searchQuery)
    );
    setsearchData(filteredItems);
    setsearching(e.target.value);
  };
  const { message } = useSelector((state) => state.AuthReducer);
  useEffect(() => {
    if(message){
      toast.success(message)
      dispatch(clearSuccessMsg());
    }
}, [message]);
  const handleAdd = (dets) => {
    setselectedMedicine([...selectedMedicine, dets]);
    setsearchData([]);
    setsearching("");
  };
  const handleRemove = (index) => {
    const updatedSelectedMedicine = selectedMedicine?.filter((item, i) => i !== index);
    setselectedMedicine(updatedSelectedMedicine);
  };
  return (
    <>
      <div className="w-full relative">
        <div className="w-full mt-4 shadow-sm p-6 flex bg-white items-end justify-start relative">
          <i className="ri-search-line text-end"></i>
          <input
            type="search"
            onChange={(e) => handelSearch(e)}
            placeholder="Search by medicine name "
            className="w-[70%] px-4  pt-4 outline-none     "
            value={searching}
          />

          {searching !== "" && searchData && searchData?.length > 0 ? (
            <div className="w-fit h-[30vh]  absolute left-10 top-full z-30 overflow-y-auto overflow-x-hidden">
              {searchData?.map((dets, index) => (
                <div
                  onClick={() => handleAdd(dets)}
                  className="flex cursor-pointer items-center shadow-md justify-between p-2 w-[30vw] bg-blue-500 text-white"
                  key={index}
                >
                  <h1>
                    {dets?.itemName} | {dets?.kom}
                  </h1>
                  <div className="flex items-center justify-center gap-2">
                    <h3>
                      {dets?.mrp} <i className="ri-price-tag-3-line"></i>
                    </h3>
                    <div className="tooltip tooltip-left" data-tip="Add Medicine">
                      <i class="ri-add-circle-fill"></i>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            ""
          )}
        </div>
      </div>
      <div className="w-full  bg-white">
        <table className="table rounded-none">
          {/* head */}
          <thead>
            <tr className="text-blue-800  opacity-100 text-sm">
              <th></th>
              <th
                className="font-semibold"
                onClick={() => handleSort("itemName")}
              >
                Medicine Name{" "}
              </th>

              <th className="font-semibold" onClick={() => handleSort("stock")}>
                Stock{" "}
              </th>
              <th className="font-semibold" onClick={() => handleSort("kom")}>
                KOM{" "}
              </th>
              <th
                className="font-semibold"
                onClick={() => handleSort("expire")}
              >
                Expire Date{" "}
              </th>
              <th
                className="font-semibold bg-blue-200"
                onClick={() => handleSort("mrp")}
              >
                Amount{" "}
              </th>
            </tr>
          </thead>
          <tbody>
            {selectedMedicine?.map((dets, index) => (
              <tr
                key={index}
                className="shadow-sm cursor-pointer hover:bg-blue-500 hover:text-white duration-100 ease-in-out"
                id="tr"
                onClick={()=>handleRemove(index)}
              >
                <td>
                  <div className="tooltip tooltip-right" data-tip="Remove">
                  <i
                    className="ri-close-circle-fill text-2xl"
                    id="i"
                    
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
                <td>{dets.stock}</td>
                <td>{dets?.kom}</td>
                <td>{dets?.expire}</td>
                <td className="bg-blue-200">{dets?.mrp}</td>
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
      <div className="w-full fixed bottom-0 left-0 flex gap-4 items-end justify-end p-4">
      <Button variant="outlined" onClick={handelSave}>
          <i className="ri-save-3-line"></i>
          Save Bill
          </Button>
        <Button onClick={()=>{
          {selectedCustomer && selectedMedicine ?  setactive(true) : toast.error("Please Select Customer and Medicines.") }
         }} variant="outlined" className=" flex gap-2">
          <img src="/receipt.png" className="h-5 w-5 object-contain" alt="" /> Print Bill
          </Button>
   
      </div>
      {/* <EditDialog data={data ? data[edit] : ""} /> */}



      <Dialog
            open={active}
            onClose={() => setactive(false)}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
            maxWidth="xl"
          >
            <DialogTitle id="alert-dialog-title">{"Sales Bill"}</DialogTitle>
            <DialogContent>
              <DialogContentText id="alert-dialog-description">
                   <Pdf
            setactive={setactive}
            selectedCustomer={selectedCustomer}
            medicines={selectedMedicine}
            setselectedCustomer={setselectedCustomer}
            setmedicines = {setselectedMedicine}
            billDate={billDate}
          />
              </DialogContentText>
            </DialogContent>
          </Dialog>
    </>
  );
};

export default SalesTable;
