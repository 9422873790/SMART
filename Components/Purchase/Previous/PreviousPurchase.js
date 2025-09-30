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

import { AddMedicine, getAllMedicine } from "@/Store/Action/Auth";
// import { getCustomer, saveBill } from "@/Store/Action/Sales";

import Pdf from "@/Components/Pdf";
import { toast } from "react-toastify";
import { clearSuccessMsg } from "@/Store/Reducers/AuthReducer";
import {
  GetVendor,
  getCustomer,
  saveBill,
  saveBillPurchase,
} from "@/Store/Action/Sales";
import DialogTable from "@/Components/Sales/DialogTable";
import TotalTable from "@/Components/Sales/TotalTable";
// import PurchaseTable from "./PurchaseTable";
import PdfPurchase from "./PdfPurchase";
import AddInventory from "@/Components/Inventory/AddInventory";
import CsvConvert from "../CsvConvert";

const PreviousPurchase = () => {
  const [view, setview] = useState(false);
  const [openmsg, setopenmsg] = useState("");
  const [selectedCustomer, setselectedCustomer] = useState([]);
  const { medicinedata, vendor, loading, message } = useSelector(
    (state) => state.AuthReducer
  );

  const [open, setopen] = useState(false);
  const [medicines, setmedicines] = useState([]);
  const [create, setcreate] = useState(false);
  console.log(vendor, 1789);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getAllMedicine());
    dispatch(GetVendor());
    if (message) {
      toast.success(message);
      setselectedCustomer("");
      setmedicines([]);
      dispatch(clearSuccessMsg());
    }
  }, [message]);
  const handleAddCustomer = (selectedMedicine) => {
    const isAlreadyAdded = medicines.some(
      (dets) => dets._id === selectedMedicine._id
    );

    if (isAlreadyAdded) {
      toast.error("Medicine is already in the list.");
    } else {
      setmedicines((prevMedicines) => [...prevMedicines, selectedMedicine]);
    }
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
  const [active, setactive] = useState(false);

  const handelPrint = () => {
    if (medicines?.length !== 0 && selectedCustomer?.length !== 0) {
      setactive(true);
      dispatch(saveBillPurchase(selectedCustomer?._id, medicineIds));
    } else if (selectedCustomer?.length === 0) {
      toast.error("Please select the vendor");
    } else if (medicines?.length === 0) {
      toast.error("Please select the medicine");
    }
  };
  const medicineIds = medicines?.map((medicine) => medicine._id);
  console.log(selectedCustomer?._id, medicineIds, 431);
  const handelSave = () => {
    if (medicines?.length !== 0 && selectedCustomer?.length !== 0) {
      dispatch(saveBillPurchase(selectedCustomer?._id, medicineIds));
      setselectedCustomer("");
      setmedicines([]);
    } else if (selectedCustomer?.length === 0) {
      toast.error("Please select the vendor");
    } else if (medicines?.length === 0) {
      toast.error("Please select the medicine");
    }
  };
  console.log(medicineIds, 528);
  const [data, setdata] = useState([]);
  useEffect(() => {
    dispatch(getAllMedicine());
    if (message) {
      setopenmsg(true);
      localStorage.removeItem("medicine");
    }
    const d = localStorage.getItem("medicine");
    const offlineNew = localStorage.getItem("offlineData");
    if (!navigator.onLine && localStorage.getItem("medicine")) {
      if (JSON.parse(offlineNew)?.length > 0) {
        setdata([...JSON.parse(d), ...JSON.parse(offlineNew)]);
        console.log("hello", 746);
        console.log(...JSON.parse(d), 746 + "data");
        console.log(JSON.parse(offlineNew), 746 + "offline");
        console.log(data, 746 + "setdata");
        console.log(
          [...JSON.parse(d), ...JSON.parse(offlineNew)],
          746 + "setdata"
        );
      } else {
        setdata(JSON.parse(d));
      }
    }
    if (navigator.onLine && medicinedata && medicinedata.length > 0) {
      setdata(medicinedata);
      localStorage.setItem("medicine", JSON.stringify(medicinedata));
      if (offlineNew) {
        const offline = [JSON.parse(offlineNew)];
        const del = offline?.map((info) => {
          const { _id, ...rest } = info;
          return rest;
        });
        del.forEach((item) => {
          dispatch(AddMedicine(item));
          console.log("send", 723);
          console.log(item, 723);
        });
        localStorage.removeItem("offlineData");
      }
    }
  }, [loading, message]);
  return (
    <>
      <div className="w-full h-fit p-6  relative">
        {active ? (
          <PdfPurchase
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
              Select Vendor <AddCircleTwoTone className="ml-2" />
            </Button>

            <div className="flex w-full items-start justify-start">
              <div className="w-fit  gap-x-3 p-4 mt-4 grid grid-cols-3 gap-2">
           

                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">Grn Type</h1>
                  <input
                    disabled
                    type="text"
                    value={selectedCustomer?.grn}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">Dist. Code</h1>
                  <input
                    disabled
                    type="text"
                    value={selectedCustomer?.dist}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">Parcel No.</h1>
                  <input
                    disabled
                    type="text"
                    value={selectedCustomer?.parcelno}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">Pur. Type</h1>
                  <input
                    disabled
                    type="text"
                    value={selectedCustomer?.purchaseType}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">Dist. Name</h1>
                  <input
                    disabled
                    type="text"
                    value={selectedCustomer?.distName}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">Address</h1>
                  <input
                    disabled
                    type="text"
                    value={selectedCustomer?.address}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">GST</h1>
                  <input
                    disabled
                    type="text"
                    value={selectedCustomer?.gst}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">Phone</h1>
                  <input
                    disabled
                    type="text"
                    value={selectedCustomer?.phone}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black ">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">Type</h1>
                  <input
                    disabled
                    type="text"
                    value={selectedCustomer?.type}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black ">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">GAN No.</h1>
                  <input
                    disabled
                    type="text"
                    value={selectedCustomer?.ganNo}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black ">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">GAN Date</h1>
                  <input
                    disabled
                    type="text"
                    value={selectedCustomer?.ganDate}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black ">
                  <h1 className="bg-blue-200 p-2 w-[8vw]">Invoice Date</h1>
                  <input
                    disabled
                    type="text"
                    value={selectedCustomer?.invoiceDate}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
                <div className="flex items-center gap-0 border-b-[1px] w-fit border-black min-w-[10vw] whitespace-nowrap">
                  <h1 className="bg-blue-200 p-2 ">Invoice Amount</h1>
                  <input
                    disabled
                    type="text"
                    value={selectedCustomer?.invoiceAmount}
                    placeholder="Type here"
                    className="p-2 px-4 bg-gray-200"
                  />
                </div>
              </div>
            </div> */}
            <div className="flex items-center justify-between">
              {/* <Button
                variant="contained"
                className="bg-gradient-to-r from-cyan-500 to-blue-500"
                onClick={() => setopen(true)}
              >
                Add Medicines <AddCircleTwoTone className="ml-2" />
              </Button> */}
 
              <Button
                variant="outlined"
                className="flex items-center justify-center gap-2"
                onClick={() => setcreate(true)}
              >
               <img src="/create.png" className="h-5 w-5 object-contain" alt="" /> Create Medicine
              </Button>
              
            </div>

            {/* <TotalTable data={medicines} /> */}
            {/* <div className="flex w-full mt-6 items-center justify-center gap-6 p-4">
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

              <AddInventory
                open={create}
                setOpen={setcreate}
                data={data}
                setdata={setdata}
              />
            </div> */}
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
            {/* <PurchaseTable
              data={vendor}
              onAddCustomer={handleAddCustomer}
              view={view}
              setview={setview}
            /> */}
            <h1>Hello</h1>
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
      <AddInventory selectedCustomer={selectedCustomer} open={create} setOpen={setcreate}/>
    </>
  );
};

export default PreviousPurchase;
