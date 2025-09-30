"use client";
import { AddCustomer, searchSales } from "@/Store/Action/Sales";
import {
  Button,
  FormControl,
  InputAdornment,
  InputLabel,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import Medicines from "./Medicines";
import Link from "next/link";
import dayjs from "dayjs";
import { DemoContainer, DemoItem } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { MobileDatePicker } from "@mui/x-date-pickers/MobileDatePicker";
import { AccountCircle, AddTwoTone } from "@mui/icons-material";
import { getSearchSalesClear } from "@/Store/Reducers/AuthReducer";
import {
  Dialog,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import Detail from "./Previous/Detail";
import SalesTable from "./SalesTable";
import { getAllMedicine } from "@/Store/Action/Auth";
import Pdf from "../Pdf";
const Details = () => {
  const [doctor, setdoctor] = useState("");
  const [name, setname] = useState("");
  const [door, setdoor] = useState("");
  const [landmark, setlandmark] = useState("");
  const [category, setcategory] = useState("");
  const [street, setstreet] = useState("");
  const [city, setcity] = useState("");
  const [credit, setcredit] = useState("");
  const [shippingname, setshippingname] = useState("");
  const [shipdoor, setshipdoor] = useState("");
  const [shiplandmark, setshiplandmark] = useState("");
  const [shipstreet, setshipstreet] = useState("");
  const [shipcity, setshipcity] = useState("");
  const [pinCode, setpinCode] = useState("");
  const [phone, setphone] = useState("");
  const [state, setstate] = useState("");
  const [open, setopen] = useState(false);
  const [openDialog, setopenDialog] = useState(false);
  const [billDate, setbillDate] = useState("");
  const [openSearch, setopenSearch] = useState(false);
  const { salesSearch, medicinedata } = useSelector(
    (state) => state.AuthReducer
  );
  const syncData = () => {
    setshippingname(name);
    setshipcity(city);
    setshipdoor(door);
    setshipcity(landmark);
    setshipstreet(street);
  };
  const [selectedCustomer, setselectedCustomer] = useState("");

  const dispatch = useDispatch();
  const Submit = () => {
    // setopen(true);

    if (
      name &&
      city &&
      category &&
      shippingname &&
      shipdoor &&
      shipstreet &&
      shiplandmark &&
      shipcity &&
      pinCode &&
      state &&
      phone
    ) {
      const info = {
        doctorName: doctor,
        name: name,
        door: door,
        street: street,
        landmark: landmark,
        city: city,
        category: category,
        phone: phone,
        shippingDetails: [
          {
            name: shippingname,
            door: shipdoor,
            street: shipstreet,
            landmark: shiplandmark,
            city: shipcity,
            pinCode: pinCode,
            state: state,
            phone: phone,
          },
        ],
      };
      dispatch(AddCustomer(info));

      setdoctor("");
      setname("");
      setdoor("");
      setstreet("");
      setlandmark("");
      setcity("");
      setcategory("");
      setcredit("");
      setshippingname("");
      setshipdoor("");
      setshiplandmark("");
      setshipstreet("");
      setshipcity("");
      setpinCode("");
      setstate("");
      setphone("");
      toast.success("Details Added Successfully");
    } else {
      toast.error("Please Fill all the details");
    }
  };
  const searchCustomer = (value) => {
    dispatch(searchSales(value));
    setopenSearch(true);
    // setselectedCustomer(value)
    if (!value || value === "") {
      dispatch(getSearchSalesClear());
      setopenSearch(false);
    }
  };
  useEffect(() => {
    const currentDate = dayjs().format("YYYY-MM-DD");
    console.log(currentDate, 321);
    setbillDate(currentDate);

    dispatch(getAllMedicine());
  }, [salesSearch]);
  const handelSelect = (dets) => {
    setselectedCustomer(dets);
    setopenSearch(false);
    dispatch(getSearchSalesClear());
  };
  const handelDeleteCustomer = () => {
    setselectedCustomer("");
  };
  console.log(billDate, 321);

  return (
    <>
      {open ? (
        ""
      ) : (
        <>
          <div className="w-full pt-4">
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
                  <Link href={"/admin/sale"}>Sales</Link>
                </li>
                <li>New Sales</li>
              </ul>
            </div>
            <div className="w-full gap-3 p-2 bg-gray-50">
              <div className="flex flex-row gap-4 px-6">
                <div className="basis-1/5">
                  <div className="form-control w-full max-w-xs cursor-pointer">
                    <label className="label">
                      <span className="label-text">Bill Date</span>
                    </label>
                    <input
                      type="date"
                      value={billDate}
                      onChange={(e) => setbillDate(e.target.value)}
                      className="input border-[1px] border-[#e5e7eb] w-full max-w-xs"
                    />
                  </div>
                </div>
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
                        Search Customers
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

                  {salesSearch ? (
                    <div className="w-full h-fit  shadow-md absolute top-full z-50 left-0">
                      {salesSearch?.map((dets, indx) => (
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
                        Add New Customer
                      </div>
                    </div>
                  ) : (
                    ""
                  )}
                </div>
                <div className="form-control basis-1/5 max-w-xs">
                  <label className="label">
                    <span className="label-text">Payment Mode</span>
                  </label>
                  <select className="select select-bordered">
                    <option selected>COD</option>
                    <option>UPI</option>
                  </select>
                </div>
                <div className="basis-1/5 flex gap-2 items-end pb-2 flex-col justify-start ">
                  <FormControl fullWidth className="h-20">
                    <InputLabel
                      htmlFor="input-with-icon-textfield"
                      className="-top-3 text-base text-black font-extralight" // Adjust the label's font size
                    >
                      Doctor Name
                    </InputLabel>
                    <TextField
                      id="input-with-icon-textfield"
                      fullWidth
                      placeholder="Enter Doctor Name"
                      // onChange={(e) => searchCustomer(e.target.value)}
                      className="text-2xl mt-auto" // Increase the input text size
                      InputProps={{
                        startAdornment: (
                          <InputAdornment
                            // onChange={(e) => searchCustomer(e.target.value)}
                            className="text-2xl pb-3"
                            position="start"
                          >
                            <i className="ri-stethoscope-line h-8 w-8 rounded-full text-center text-white p-1 bg-[#4692DD]"></i>
                          </InputAdornment>
                        ),
                      }}
                      variant="standard"
                    />
                  </FormControl>
                  {/* {salesSearch ?   <div className="w-full h-fit  shadow-md">
                    {salesSearch?.map((dets, indx) =>(
                        <div
                        key={indx}
                        className="w-full flex flex-col p-2 text-white "
                        style={{
                          backgroundColor: "hsl(203.71deg 100% 48.63%)",
                        }}
                      >
                      
                        <h1>{dets?.name}</h1>
                        <h3>7894561230</h3>
                      </div>
                    ))}

                    <div className="w-full flex items-center justify-start py-4 px-2 font-semibold shadow-md gap-2 text-black bg-white">
                      <i className="ri-add-circle-fill text-2xl text-[#4692DD]"></i>{" "}
                      Add New Customer
                    </div>
                  </div> : ""} */}
                </div>
              </div>
            </div>
            {/* <Detail selected={selectedCustomer}/> */}
            <SalesTable
              data={medicinedata}
              billDate={billDate}
              selectedCustomer={selectedCustomer}
              setselectedCustomer={setselectedCustomer}
            />
          </div>

          <Dialog
            open={openDialog}
            onClose={() => setopenDialog(false)}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
            maxWidth="xl"
          >
            <DialogTitle id="alert-dialog-title">{"Bill Details"}</DialogTitle>
            <DialogContent>
              <DialogContentText id="alert-dialog-description">
                <div className="w-[70vw]  flex-col relative">
                  <div className="w-full  h-1/2 flex flex-col items-start justify-center p-6 relative">
                    <h1 className="text-4xl font-semibold">Customer Details</h1>
                    <div className=" p-4  w-full flex h-[80%] items-center justify-center gap-[3vw]  flex-wrap relative ">
                      <div className="grid gap-2">
                        <h2 className="text-sm w-fit">Doctor Name</h2>
                        <input
                          type="text"
                          placeholder="Type here"
                          value={doctor}
                          onChange={(e) => setdoctor(e.target.value)}
                          className="input input-md input-bordered w-full max-w-xs"
                        />
                      </div>

                      <div className="grid gap-2">
                        <h2 className="text-sm w-fit">Name</h2>
                        <input
                          type="text"
                          placeholder="Type here"
                          value={name}
                          onChange={(e) => setname(e.target.value)}
                          className="input input-md input-bordered w-full max-w-xs"
                        />
                      </div>
                      <div className="grid gap-2">
                        <h2 className="text-sm w-fit">Door/Flat</h2>
                        <input
                          type="text"
                          value={door}
                          placeholder="Type here"
                          onChange={(e) => setdoor(e.target.value)}
                          className="input input-md input-bordered w-full max-w-xs"
                        />
                      </div>
                      <div className="grid gap-2">
                        <h2 className="text-sm w-fit">Street</h2>
                        <input
                          type="text"
                          placeholder="Type here"
                          value={street}
                          onChange={(e) => setstreet(e.target.value)}
                          className="input input-md input-bordered w-full max-w-xs"
                        />
                      </div>
                      <div className="grid gap-2">
                        <h2 className="text-sm w-fit">Landmark</h2>
                        <input
                          type="text"
                          onChange={(e) => setlandmark(e.target.value)}
                          placeholder="Type here"
                          value={landmark}
                          className="input input-md input-bordered w-full max-w-xs"
                        />
                      </div>
                      <div className="grid gap-2">
                        <h2 className="text-sm w-fit">City/Place</h2>
                        <input
                          type="text"
                          onChange={(e) => setcity(e.target.value)}
                          placeholder="Type here"
                          value={city}
                          className="input input-md input-bordered w-full max-w-xs"
                        />
                      </div>
                      <div className="grid gap-2">
                        <h2 className="text-sm w-fit">Category</h2>
                        <input
                          type="text"
                          placeholder="Type here"
                          value={category}
                          onChange={(e) => setcategory(e.target.value)}
                          className="input input-md input-bordered w-full max-w-xs"
                        />
                      </div>
                      <div className="grid gap-2">
                        <h2 className="text-sm w-fit">Phone</h2>
                        <input
                          type="number"
                          placeholder="Type here"
                          value={credit}
                          onChange={(e) => setcredit(e.target.value)}
                          className="input input-md input-bordered w-full max-w-xs"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="w-full h-1/2 items-start justify-center flex flex-col p-6 relative">
                    <div className="flex items-center justify-center gap-4">
                      <h1 className="text-4xl font-semibold">
                        Shipping Details
                      </h1>
                      <Button
                        variant="contained"
                        onClick={syncData}
                        className="bg-green-600 capitalize hover:bg-green-600"
                      >
                        Sync data <i className="ri-loop-left-line ml-2"></i>
                      </Button>
                    </div>
                    <div className="p-4  w-full flex h-[80%] items-center justify-center gap-[3vw]  flex-wrap relative ">
                      <div className="grid gap-2">
                        <h2 className="text-sm w-fit">Name</h2>
                        <input
                          type="text"
                          placeholder="Type here"
                          onChange={(e) => setshippingname(e.target.value)}
                          value={shippingname}
                          className="input input-md input-bordered w-full max-w-xs"
                        />
                      </div>

                      <div className="grid gap-2">
                        <h2 className="text-sm w-fit">Door/Flat</h2>
                        <input
                          type="text"
                          placeholder="Type here"
                          value={shipdoor}
                          onChange={(e) => setshipdoor(e.target.value)}
                          className="input input-md input-bordered w-full max-w-xs"
                        />
                      </div>
                      <div className="grid gap-2">
                        <h2 className="text-sm w-fit">Street</h2>
                        <input
                          type="text"
                          placeholder="Type here"
                          value={shipstreet}
                          onChange={(e) => setshipstreet(e.target.value)}
                          className="input input-md input-bordered w-full max-w-xs"
                        />
                      </div>

                      <div className="grid gap-2">
                        <h2 className="text-sm w-fit">Landmark</h2>
                        <input
                          type="text"
                          placeholder="Type here"
                          value={shiplandmark}
                          onChange={(e) => setshiplandmark(e.target.value)}
                          className="input input-md input-bordered w-full max-w-xs"
                        />
                      </div>
                      <div className="grid gap-2">
                        <h2 className="text-sm w-fit">City/Place</h2>
                        <input
                          type="text"
                          placeholder="Type here"
                          value={shipcity}
                          onChange={(e) => setshipcity(e.target.value)}
                          className="input input-md input-bordered w-full max-w-xs"
                        />
                      </div>
                      <div className="grid gap-2">
                        <h2 className="text-sm w-fit">Pin Code</h2>
                        <input
                          type="number"
                          placeholder="Type here"
                          value={pinCode}
                          onChange={(e) => setpinCode(e.target.value)}
                          className="input input-md input-bordered w-full max-w-xs"
                        />
                      </div>

                      <div className="grid gap-2">
                        <h2 className="text-sm w-fit">State Name</h2>
                        <input
                          type="text"
                          placeholder="Type here"
                          value={state}
                          onChange={(e) => setstate(e.target.value)}
                          className="input input-md input-bordered w-full max-w-xs"
                        />
                      </div>
                      <div className="grid gap-2">
                        <h2 className="text-sm w-fit">Phone No.</h2>
                        <input
                          type="number"
                          value={phone}
                          onChange={(e) => setphone(e.target.value)}
                          placeholder="Type here"
                          className="input input-md input-bordered w-full max-w-xs"
                        />
                      </div>
                    </div>
                  </div>
                  <span></span>
                  <Button
                    variant="contained"
                    className="bg-blue-600 absolute -bottom-4 right-14 px-8"
                    onClick={Submit}
                  >
                    Next <i className="ri-arrow-right-line ml-2"></i>
                  </Button>
                </div>
              </DialogContentText>
            </DialogContent>
          </Dialog>
        </>
      )}

      {open ? <Medicines open={open} setopen={setopen} /> : ""}
    </>
  );
};

export default Details;
