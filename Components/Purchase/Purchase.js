"use client";
import { Button } from "@mui/material";
import React, { useEffect, useState } from "react";
import Medicines from "../Sales/Medicines";
import { useDispatch, useSelector } from "react-redux";
import { NewPurchase, searchPurchase } from "@/Store/Action/Sales";
import { toast } from "react-toastify";
import {
  clearSuccessMsg,
  getSearchPurchaseClear,
} from "@/Store/Reducers/AuthReducer";
import Link from "next/link";
import { DemoContainer, DemoItem } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { MobileDatePicker } from "@mui/x-date-pickers/MobileDatePicker";
import { AccountCircle, AddTwoTone } from "@mui/icons-material";
import {
  FormControl,
  InputAdornment,
  InputLabel,
  TextField,
} from "@mui/material";
import {
  Dialog,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import CsvConvert from "./CsvConvert";
import PreviousPurchase from "./Previous/PreviousPurchase";
import PurchaseTable from "./PurchaseTable";
import { getAllMedicine } from "@/Store/Action/Auth";
const Purchase = () => {
  const [open, setopen] = useState(false);
  const [grn, setgrn] = useState("");
  const [dist, setdist] = useState("");
  const [parcelNo, setparcelNo] = useState("");
  const [purchaseType, setpurchaseType] = useState("");
  const [distName, setdistName] = useState("");
  const [address, setaddress] = useState("");
  const [gst, setgst] = useState("");
  const [phone, setphone] = useState("");
  const [type, settype] = useState("");
  const [ganNo, setganNo] = useState("");
  const [ganDate, setganDate] = useState("");
  const [ganAmount, setganAmount] = useState("");
  const [invoiceNo, setinvoiceNo] = useState("");
  const [invoiveDate, setinvoiveDate] = useState("");
  const [invoiceAmount, setinvoiceAmount] = useState("");
  const [openSearch, setopenSearch] = useState(false);
  const [openDialog, setopenDialog] = useState(false);
  const [selectedCustomer, setselectedCustomer] = useState("");
  const [name, setname] = useState("")
  const dispatch = useDispatch();
  const { message, purchaseSearch,medicinedata } = useSelector((state) => state.AuthReducer);
console.log(purchaseSearch,426);
  const handelSubmit = () => {
    if (
      name &&
      grn &&
      dist &&
      parcelNo &&
      purchaseType &&
      distName &&
      address &&
      gst &&
      phone &&
      type &&
      ganNo &&
      ganDate &&
      ganAmount &&
      invoiceNo &&
      invoiveDate &&
      invoiceAmount
    ) {
      const info = {
        name:name,
        grn: grn,
        dist: dist,
        parcelno: parcelNo,
        purchaseType: purchaseType,
        distName: distName,
        address: address,
        gst: gst,
        phone: phone,
        type: type,
        ganNo: ganNo,
        ganDate: ganDate,
        ganAmount: ganAmount,
        invoiceNo: invoiceNo,
        invoiceDate: invoiveDate,
        invoiceAmount: invoiceAmount,
      };
      dispatch(NewPurchase(info));
      setgrn("");
      setdist("");
      setparcelNo("");
      setpurchaseType("");
      setdistName("");
      setaddress("");
      setgst("");
      setphone("");
      settype("");
      setganNo("");
      setganDate("");
      setganAmount("");
      setinvoiceNo("");
      setinvoiveDate("");
      setinvoiceAmount("");
    } else {
      toast.error("Please fill all the details");
    }
  };
  useEffect(() => {
    dispatch(getAllMedicine());
    if (message) {
      toast.success(message);
      dispatch(clearSuccessMsg());
    }
  }, [message]);
  const searchCustomer = (value) => {
    dispatch(searchPurchase(value));
    setopenSearch(true);
    // setselectedCustomer(value)
    if (!value || value === "") {
      dispatch(getSearchPurchaseClear());
      setopenSearch(false);
    }
  };
  useEffect(() => {}, [purchaseSearch]);
  const handelSelect = (dets) => {
    setselectedCustomer(dets);
    setopenSearch(false);
    // dispatch(getSearchPurchaseClear());
  };
  const handelDeleteCustomer = () => {
    setselectedCustomer("");
  };
  return (
    <>
      {!open ? (
        <>
          <div className="w-full pt-4">
            <div className="w-full flex items-center justify-between p-4 px-6">
            <div className="text-sm breadcrumbs ml-4">
              <ul>
                <li>
                  <Link
                    href={"/admin/dashboard"}
                    className="flex items-center justify-center gap-1"
                  >
                    {/* <i className="ri-dashboard-line text-base"></i> */}
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href={"/admin/purchase"}>Purchase</Link>
                </li>
                <li>New Purchase</li>
              </ul>
          
            </div>
            <Button
                onClick={() => setopenDialog(true)}
                variant="contained"
                className="bg-blue-600"
              >
                Add New Distributor
              </Button>
              
            </div>
       
            <div className="w-full gap-3 p-2 bg-gray-50">
              <div className="flex flex-row items-end  gap-4 px-6">
              <div className="basis-1/3 flex gap-2 items-end pb-2 flex-col justify-end relative">
                  {selectedCustomer ? (
                    <div
                      className="w-full flex flex-col p-2 text-black bg-white py-3 border-2 relative"
                      // style={{
                      //   backgroundColor: "hsl(203.71deg 100% 48.63%)",
                      // }}
                      // onClick={()=>setselectedCustomer(dets)}
                    >
                      <h1>{selectedCustomer?.name}</h1>
                      <h3>{selectedCustomer?.phone}</h3>

                      <div className="flex absolute right-5 text-xl gap-2 top-1/2 -translate-y-1/2">
                        <i className="ri-pencil-fill"></i>
                        <i
                          onClick={handelDeleteCustomer}
                          className="ri-close-circle-fill"
                        ></i>
                      </div>
                    </div>
                  ) : (
                    <FormControl fullWidth className="h-20 mt-auto ">
                      <InputLabel
                        htmlFor="input-with-icon-textfield"
                        className="-top-3 text-base text-black font-extralight" // Adjust the label's font size
                      >
                        Search Distributor
                      </InputLabel>
                      <TextField
                        id="input-with-icon-textfield"
                        fullWidth
                        placeholder="Enter customer Name or Phone no."
                        onChange={(e) => searchCustomer(e.target.value)}
                        className="text-2xl mt-auto"
                        InputProps={{
                          startAdornment: (
                            <InputAdornment
                              onChange={(e) => searchCustomer(e.target.value)}
                              className="text-2xl pb-3"
                              position="start"
                            >
                              <AccountCircle className="h-8 w-8" />
                            </InputAdornment>
                          ),
                        }}
                        variant="standard"
                      />
                    </FormControl>
                  )}

                  {openSearch && purchaseSearch ? (
                    <div className="w-full h-fit  shadow-md absolute top-full z-50 left-0">
                      {purchaseSearch?.map((dets, indx) => (
                        <div
                          key={indx}
                          className="w-full flex flex-col p-2 text-white relative"
                          style={{
                            backgroundColor: "hsl(203.71deg 100% 48.63%)",
                          }}
                          onClick={() => handelSelect(dets)}
                        >
                          <h1>{dets?.name}</h1>
                          <h3>{dets?.phone}</h3>
                        </div>
                      ))}

                      <div
                        onClick={() => setopenDialog(true)}
                        className="w-full flex items-center justify-start py-4 px-2 font-semibold shadow-md gap-2 text-black bg-white"
                      >
                        <i className="ri-add-circle-fill text-2xl text-[#4692DD]"></i>{" "}
                        Add New Distributor
                      </div>
                    </div>
                  ) : (
                    ""
                  )}
                </div>
                <div className="basis-1/5">
                <div className="form-control w-full max-w-xs cursor-pointer">
                    <label className="label">
                      <span className="label-text">Bill Date</span>
                    </label>
                    <input
                      type="date"
                      // value={billDate}
                      // onChange={(e)=>setbillDate(e.target.value)}
                      className="input border-[1px] border-[#e5e7eb] w-full max-w-xs"
                    />
                  </div>
                </div>
                <div className="basis-1/5">
                <div className="form-control w-full max-w-xs cursor-pointer">
                    <label className="label">
                      <span className="label-text">Due Date</span>
                    </label>
                    <input
                      type="date"
                      // value={billDate}
                      // onChange={(e)=>setbillDate(e.target.value)}
                      className="input border-[1px] border-[#e5e7eb] w-full max-w-xs"
                    />
                  </div>
                </div>
               
              </div>
              <PreviousPurchase/>
              <PurchaseTable
              data={medicinedata}
              // billDate={billDate}
              selectedCustomer={selectedCustomer}
              setselectedCustomer={setselectedCustomer}
            />
            </div>
          </div>
          <Dialog
            open={openDialog}
            onClose={() => setopenDialog(false)}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
            maxWidth="xl"
          >
            {/* <DialogTitle id="alert-dialog-title">{"Bill Details"}</DialogTitle> */}
            <DialogContent>
              <DialogContentText id="alert-dialog-description">
                <div className="w-[70vw]  mx-auto h-fit grid grid-cols-1 place-content-center gap-4 place-items-start pt-8 px-8 relative">
                  <h1 className="w-full text-center text-4xl">
                    Add Distributors Details
                  </h1>
                  <div className="form-control  max-w-xs h-fit">
                    <label className="label">
                      <span className="label-text">Name</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Type here"
                      value={name}
                      onChange={(e) => setname(e.target.value)}
                      className="input rounded-sm input-bordered w-full max-w-xs"
                    />
                  </div>
                  <div className="form-control  max-w-xs h-fit">
                    <label className="label">
                      <span className="label-text">Grn Type</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Type here"
                      value={grn}
                      onChange={(e) => setgrn(e.target.value)}
                      className="input rounded-sm input-bordered w-full max-w-xs"
                    />
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="form-control w-full max-w-xs h-fit">
                      <label className="label">
                        <span className="label-text">Dist. Code</span>
                      </label>
                      <input
                        type="number"
                        placeholder="Type here"
                        onChange={(e) => setdist(e.target.value)}
                        value={dist}
                        className="input rounded-sm input-bordered w-full max-w-xs"
                      />
                    </div>
                    <div className="form-control w-full max-w-xs h-fit">
                      <label className="label">
                        <span className="label-text">Parcel No.</span>
                      </label>
                      <input
                        type="number"
                        placeholder="Type here"
                        onChange={(e) => setparcelNo(e.target.value)}
                        value={parcelNo}
                        className="input rounded-sm input-bordered w-full max-w-xs"
                      />
                    </div>
                  </div>
                  <div className="form-control w-full max-w-xs h-fit">
                    <label className="label">
                      <span className="label-text">Pur. Type</span>
                    </label>
                    <input
                      type="number"
                      placeholder="Type here"
                      onChange={(e) => setpurchaseType(e.target.value)}
                      value={purchaseType}
                      className="input rounded-sm input-bordered w-full max-w-xs"
                    />
                  </div>
                  <div className="form-control w-full max-w-xs h-fit">
                    <label className="label">
                      <span className="label-text">Dist. Name</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Type here"
                      onChange={(e) => setdistName(e.target.value)}
                      value={distName}
                      className="input rounded-sm input-bordered w-full max-w-xs"
                    />
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="form-control w-full max-w-xs h-fit">
                      <label className="label">
                        <span className="label-text">Address</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Type here"
                        onChange={(e) => setaddress(e.target.value)}
                        value={address}
                        className="input rounded-sm input-bordered w-full max-w-xs"
                      />
                    </div>
                    <div className="form-control w-full max-w-xs h-fit">
                      <label className="label">
                        <span className="label-text">GST</span>
                      </label>
                      <input
                        type="number"
                        placeholder="Type here"
                        onChange={(e) => setgst(e.target.value)}
                        value={gst}
                        className="input rounded-sm input-bordered w-full max-w-xs"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="form-control w-full max-w-xs h-fit">
                      <label className="label">
                        <span className="label-text">Phone</span>
                      </label>
                      <input
                        type="number"
                        placeholder="Type here"
                        onChange={(e) => setphone(e.target.value)}
                        value={phone}
                        className="input rounded-sm input-bordered w-full max-w-xs"
                      />
                    </div>
                    <div className="form-control w-full max-w-xs h-fit">
                      <label className="label">
                        <span className="label-text">Type</span>
                      </label>
                      <input
                        type="number"
                        placeholder="Type here"
                        onChange={(e) => settype(e.target.value)}
                        value={type}
                        className="input rounded-sm input-bordered w-full max-w-xs"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="form-control w-full max-w-xs h-fit">
                      <label className="label">
                        <span className="label-text">GAN No.</span>
                      </label>
                      <input
                        type="number"
                        placeholder="Type here"
                        onChange={(e) => setganNo(e.target.value)}
                        value={ganNo}
                        className="input rounded-sm input-bordered w-full max-w-xs"
                      />
                    </div>
                    <div className="form-control w-full max-w-xs h-fit">
                      <label className="label">
                        <span className="label-text">GAN Date</span>
                      </label>
                      <input
                        type="date"
                        placeholder="Type here"
                        onChange={(e) => setganDate(e.target.value)}
                        value={ganDate}
                        className="input rounded-sm input-bordered w-full max-w-xs"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="form-control w-full max-w-xs h-fit">
                      <label className="label">
                        <span className="label-text">GAN Amount</span>
                      </label>
                      <input
                        type="number"
                        placeholder="Type here"
                        onChange={(e) => setganAmount(e.target.value)}
                        value={ganAmount}
                        className="input rounded-sm input-bordered w-full max-w-xs"
                      />
                    </div>
                    <div className="form-control w-full max-w-xs h-fit">
                      <label className="label">
                        <span className="label-text">Invoice No.</span>
                      </label>
                      <input
                        type="number"
                        placeholder="Type here"
                        onChange={(e) => setinvoiceNo(e.target.value)}
                        value={invoiceNo}
                        className="input rounded-sm input-bordered w-full max-w-xs"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="form-control w-full max-w-xs h-fit">
                      <label className="label">
                        <span className="label-text">Invoice Date</span>
                      </label>
                      <input
                        type="date"
                        placeholder="Type here"
                        onChange={(e) => setinvoiveDate(e.target.value)}
                        value={invoiveDate}
                        className="input rounded-sm input-bordered w-full max-w-xs"
                      />
                    </div>
                    <div className="form-control w-full max-w-xs h-fit">
                      <label className="label">
                        <span className="label-text">Invoice Amount</span>
                      </label>
                      <input
                        type="number"
                        placeholder="Type here"
                        onChange={(e) => setinvoiceAmount(e.target.value)}
                        value={invoiceAmount}
                        className="input rounded-sm input-bordered w-full max-w-xs"
                      />
                    </div>
                  </div>
                  <span></span>
                  <span></span>
                  <Button
                    onClick={handelSubmit}
                    className="bg-blue-600"
                    variant="contained"
                  >
                    Add{" "}
                  </Button>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </DialogContentText>
            </DialogContent>
          </Dialog>
        </>
      ) : (
        ""
      )}
      {open ? <Medicines open={open} setopen={setopen} /> : ""}
    </>
  );
};

export default Purchase;
