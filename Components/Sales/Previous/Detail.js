"use client";
import { AddCircleTwoTone } from "@mui/icons-material";
import {
  Button,
  Dialog,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { getAllMedicine } from "@/Store/Action/Auth";
import { getCustomer, saveBill } from "@/Store/Action/Sales";
import CustomerTable from "./CustomerTable";
import DialogTable from "../DialogTable";
import TotalTable from "../TotalTable";
import Pdf from "@/Components/Pdf";
import { toast } from "react-toastify";
import { clearSuccessMsg } from "@/Store/Reducers/AuthReducer";

const Detail = ({selected}) => {
  const [view, setview] = useState(false);
  const [selectedCustomer, setselectedCustomer] = useState("");
  const { medicinedata, customer, loading, message } = useSelector(
    (state) => state.AuthReducer
  );

  const [open, setopen] = useState(false);
  const [medicines, setmedicines] = useState([]);
// console.log(selected,selectedCustomer,732);
  const dispatch = useDispatch();
  useEffect(() => {

    dispatch(getCustomer());
    dispatch(getAllMedicine());
    if(message){
      toast.success(message);
      setmedicines([]);
      dispatch(clearSuccessMsg());
    }
  }, [message]);
  const handleAddCustomer = (selectedMedicine) => {
    setselectedCustomer(selectedMedicine);
  };
  const handleAddMedicine = (selectedMedicine) => {
    const isAlreadyAdded = medicines.some(
      (dets) => dets._id === selectedMedicine._id
    );

    if (isAlreadyAdded) {
      toast.error("Medicine is already in the list.");
    } else {
      setmedicines((prevMedicines) => [...prevMedicines, selectedMedicine]);
    }
  };
  useEffect(() => {
    if(selected){

      setselectedCustomer(selected)
      console.log(selectedCustomer,732);
    }
  }, [])
  console.log(selectedCustomer,732);
  console.log(selected,732);
  
  const [active, setactive] = useState(false);
  const handelPrint = () => {
    if (medicines?.length !== 0 && selectedCustomer?.length !== 0) {
      setactive(true);
      dispatch(saveBill(selectedCustomer?._id, medicineIds));
    } else if (selectedCustomer?.length === 0) {
      toast.error("Please select the customer");
    } else if (medicines?.length === 0) {
      toast.error("Please select the medicine");
    }
  };
  const medicineIds = medicines?.map((medicine) => medicine._id);

  const handelSave = () => {
    if (medicines?.length !== 0 && selectedCustomer?.length !== 0) {
      dispatch(saveBill(selectedCustomer?._id, medicineIds));
    } else if (selectedCustomer?.length === 0) {
      toast.error("Please select the customer");
    } else if (medicines?.length === 0) {
      toast.error("Please select the medicine");
    }
  };
  console.log(medicineIds, 528);
  return (
    <>
      <div className="w-full h-full p-6 ">
        {active ? (
          <Pdf
            setactive={setactive}
            selectedCustomer={selectedCustomer}
            medicines={medicines}
          />
        ) : (
          <>
            {/* <Button
              variant="contained"
              className="bg-gradient-to-r from-cyan-500 to-blue-500"
              onClick={() => setview(true)}
            >
              Add Customers <AddCircleTwoTone className="ml-2" />
            </Button>

            <div className="flex w-full items-start justify-start">
              <div className="w-fit  gap-x-3 p-4 mt-4 flex flex-col flex-wrap gap-0 items-start justify-start">
                <h1 className="p-3 text-2xl w-full  text-center mt-auto">
                  Customer Details
                </h1>

                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">Doctor Name</h1>
                  <input
                  disabled
                    type="text"
                    value={selectedCustomer?.doctorName}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">Name</h1>
                  <input
                  disabled
                    type="text"
                    value={selectedCustomer?.name}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">Category</h1>
                  <input
                  disabled
                    type="text"
                    value={selectedCustomer?.category}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">City</h1>
                  <input
                  disabled
                    type="text"
                    value={selectedCustomer?.city}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">Landmark</h1>
                  <input
                  disabled
                    type="text"
                    value={selectedCustomer?.landmark}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">Door/Flat</h1>
                  <input
                  disabled
                    type="text"
                    value={selectedCustomer?.door}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">Street</h1>
                  <input
                  disabled
                    type="text"
                    value={selectedCustomer?.street}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black ">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">Credit</h1>
                  <input
                  disabled
                    type="text"
                    value={selectedCustomer?.credit}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
              </div>
              <div className="w-fit  gap-x-3 p-4 mt-4 flex flex-col flex-wrap gap-0 items-start justify-start">
                <h1 className="p-3 text-2xl w-full  text-center mt-auto">
                  Shipping Details
                </h1>
                {selectedCustomer?.shippingDetails?.map((dets, indx) => (
                  <>
                    <div className="flex items-center gap-0 border-b-[1px] w-fit border-black ">
                      <h1 className="bg-blue-200 p-2 w-[8vw]">Name</h1>
                      <input
                      disabled
                        type="text"
                        value={dets?.name}
                        placeholder="Type here"
                        className="p-2 px-4 bg-gray-200"
                      />
                    </div>
                    <div className="flex items-center gap-0 border-b-[1px] w-fit border-black ">
                      <h1 className="bg-blue-200 p-2 w-[8vw]">City</h1>
                      <input
                      disabled
                        type="text"
                        value={dets?.city}
                        placeholder="Type here"
                        className="p-2 px-4 bg-gray-200"
                      />
                    </div>
                    <div className="flex items-center gap-0 border-b-[1px] w-fit border-black ">
                      <h1 className="bg-blue-200 p-2 w-[8vw]">Door</h1>
                      <input
                      disabled
                        type="text"
                        value={dets?.door}
                        placeholder="Type here"
                        className="p-2 px-4 bg-gray-200"
                      />
                    </div>
                    <div className="flex items-center gap-0 border-b-[1px] w-fit border-black ">
                      <h1 className="bg-blue-200 p-2 w-[8vw]">Street</h1>
                      <input
                      disabled
                        type="text"
                        value={dets?.street}
                        placeholder="Type here"
                        className="p-2 px-4 bg-gray-200"
                      />
                    </div>
                    <div className="flex items-center gap-0 border-b-[1px] w-fit border-black ">
                      <h1 className="bg-blue-200 p-2 w-[8vw]">State</h1>
                      <input
                      disabled
                        type="text"
                        value={dets?.state}
                        placeholder="Type here"
                        className="p-2 px-4 bg-gray-200"
                      />
                    </div>
                    <div className="flex items-center gap-0 border-b-[1px] w-fit border-black ">
                      <h1 className="bg-blue-200 p-2 w-[8vw]">Pin Code</h1>
                      <input
                      disabled
                        type="text"
                        value={dets?.pinCode}
                        placeholder="Type here"
                        className="p-2 px-4 bg-gray-200"
                      />
                    </div>
                    <div className="flex items-center gap-0 border-b-[1px] w-fit border-black ">
                      <h1 className="bg-blue-200 p-2 w-[8vw]">Landmark</h1>
                      <input
                      disabled
                        type="text"
                        value={dets?.landmark}
                        placeholder="Type here"
                        className="p-2 px-4 bg-gray-200"
                      />
                    </div>
                    <div className="flex items-center gap-0 border-b-[1px] w-fit border-black ">
                      <h1 className="bg-blue-200 p-2 w-[8vw]">Phone</h1>
                      <input
                      disabled
                        type="text"
                        value={dets?.phone}
                        placeholder="Type here"
                        className="p-2 px-4 bg-gray-200"
                      />
                    </div>
                  </>
                ))}
              </div>
            </div> */}
            <Button
              variant="contained"
              className="bg-gradient-to-r from-cyan-500 to-blue-500"
              onClick={() => setopen(true)}
            >
              Add Medicines <AddCircleTwoTone className="ml-2" />
            </Button>
            <TotalTable data={medicines} />
            <div className="flex w-full mt-6 items-center justify-center gap-6 p-4">
              <Button
                variant="contained"
                onClick={handelSave}
                className="bg-blue-600"
              >
                Save Bill
              </Button>
              <Button
                variant="contained"
                className="bg-blue-600"
                onClick={handelPrint}
              >
                Save & Print Bill
              </Button>
            </div>
          </>
        )}
      </div>
      <Dialog
        open={view}
        onClose={() => setview(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        maxWidth="xl"
      >
        <DialogTitle id="alert-dialog-title">{"Customer Details"}</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            <CustomerTable
              data={customer}
              onAddCustomer={handleAddCustomer}
              view={view}
              setview={setview}
            />
          </DialogContentText>
        </DialogContent>
      </Dialog>
      <Dialog
        open={open}
        onClose={() => setopen(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        maxWidth="xl"
      >
        <DialogTitle id="alert-dialog-title">{"Add Medicine"}</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            <DialogTable
              data={medicinedata}
              onAddMedicine={handleAddMedicine}
              setview={setopen}
            />
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Detail;
