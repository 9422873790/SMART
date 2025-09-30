"use client";
import Nav from "@/Components/Nav/Nav";
import {
  Alert,
  AlertTitle,
  Box,
  Chip,
  DialogContentText,
  Divider,
  ListItem,
  TextField,
} from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import InputLabel from "@mui/material/InputLabel";

import FormControl from "@mui/material/FormControl";

import { useTheme } from "@mui/material/styles";
import OutlinedInput from "@mui/material/OutlinedInput";
import { MenuItem, Select } from "@mui/material";
// import Chip from "@mui/material/Chip";
import { v4 as uuidv4 } from "uuid";
// import { addInitial, updateInitialCase } from "@/store/Action/Authentication";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

const names = ["English", "Hindi", "Gujrati", "Marathi"];

function getStyles(name, language, theme) {
  return {
    fontWeight:
      language?.indexOf(name) === -1
        ? theme.typography.fontWeightRegular
        : theme.typography.fontWeightMedium,
  };
}
import Slide from "@mui/material/Slide";
import { CloseTwoTone } from "@mui/icons-material";
import { AddMedicine, AddMedicineCsv } from "@/Store/Action/Auth";
import { addMedicine, uploadMedicineCSVClear } from "@/Store/Reducers/AuthReducer";
import CsvConvert from "../Purchase/CsvConvert";
import { toast } from "react-toastify";
import ShortUniqueId from "short-unique-id";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="down" ref={ref} {...props} />;
});
const Transitionedu = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const TopDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiPaper-root": {
    margin: 0,
    [theme.breakpoints.up("sm")]: {
      top: "50px", // Adjust the value as needed
      position: "absolute",
      width: "50vw",
      padding: "3vw",
    },
  },
}));
const EducationDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiPaper-root": {
    [theme.breakpoints.up("sm")]: {
      width: "fit-content",
      padding: "1vw",
    },
  },
}));
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
    height: "calc(100% - 64px)", // Adjust this value as needed
    overflowY: "scroll",
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1),
  },
}));
const AddInventory = ({ open, setOpen, data, setdata,selectedCustomer }) => {
  const theme = useTheme();
  const { randomUUID } = new ShortUniqueId({ length: 10 });

  const [itemName, setitemName] = useState("");
  const [of, setof] = useState([]);
  const [kom, setkom] = useState("");
  const [stock, setstock] = useState("");

  const [expire, setexpire] = useState("");
  const [iu, setiu] = useState("");
  const [company, setcompany] = useState("");
  const [salesPerson, setsalesPerson] = useState("");
  const [mrp, setmrp] = useState("");
  const [offline, setoffline] = useState([]);
  const dispatch = useDispatch();
  const [jsonData, setjsonData] = useState([]);
  const [batch, setbatch] = useState("");
  const {messagecsv} = useSelector((state)=>state.AuthReducer);
  const handelSubmit = (e) => {
    e.preventDefault();

    if (navigator.onLine) {
      const info = {
        itemName: itemName,
        kom: kom,
        stock: stock,
        expire: expire,
        iu: iu,
        mrp: mrp,
        company: company,
        salesPerson: salesPerson,
        batch:batch,
        distributor:selectedCustomer?._id
      };
      dispatch(AddMedicine(info));
      setOpen(false);
      setitemName("");
      setkom("");
      setstock("");
      setexpire("");
      setiu("");
      setmrp("");
      setcompany("");
      setsalesPerson("");
    }

    if (!navigator.onLine) {
      const info = {
        _id: uuidv4(),
        itemName: itemName,
        kom: kom,
        stock: stock,
        expire: expire,
        iu: iu,
        mrp: mrp,
        company: company,
        salesPerson: salesPerson,
      };
      setoffline([...offline, info]);
      const of = localStorage.getItem("offlineData");
      const off = JSON.parse(of);
      console.log(off, of, 456);
      if (off) {
        localStorage.setItem("offlineData", JSON.stringify([...off, info]));
      } else {
        localStorage.setItem("offlineData", JSON.stringify([info]));
      }
      setitemName("");
      setkom("");
      setstock("");
      setexpire("");
      setiu("");
      setmrp("");
      setcompany("");
      setsalesPerson("");
      setoffline([...offline, info]);

      // Then store the updated offline state in localStorage
      // setOpen(false);
      // dispatch(addMedicine({"message":"Meidicne is added successfully"}))
    }

    // dispatch(updateInitialCase(info,data[0]?._id))
  };

  useEffect(() => {
  if(messagecsv){
    toast.success(messagecsv);
    setjsonData([]);
    dispatch(uploadMedicineCSVClear());
  }

 
  }, [messagecsv]);
  const handleRemove = (index) => {
    const remove = jsonData?.filter((item, i) => i !== index);
    setjsonData(remove);
  };
const handelClose = ()=>{
  setOpen(false)
  setjsonData([])
}
const handelAddMedicineCsv = ()=>{
  dispatch(AddMedicineCsv(jsonData))
}
const generateBatch = ()=>{
  setbatch(randomUUID());
}
  // useEffect(() => {
  // setinsurerName(data[0]?.insurer)
  // setitemName(data[0]?.itemName);
  // setCustomerDOB(data[0]?.customerdob);
  // setkom(data[0]?.kom);
  // setgender(data[0]?.gender);
  // setstock(data[0]?.stock);
  // setreceivedDate(data[0]?.recevieddate);
  // setexpire(data[0]?.expire);
  // setiu(data[0]?.salescontact);
  // setcompany(data[0]?.company);
  // setcustomerEmail(data[0]?.customeremail);
  // setcustomerAddress(data[0]?.customeraddress);
  // setcustomerState(data[0]?.state);
  // setcustomerCity(data[0]?.city);
  // setidProof(data[0]?.id);
  // setidType(data[0]?.idtype);
  // setnomineeName(data[0]?.nomineename);
  // setnomineeDOB(data[0]?.nomineedob);
  // setcustomerPincode(data[0]?.pincode)
  // setlanguage(data[0]?.language || []);
  // setoccupation(data[0]?.occupation);
  // setapplicationNumber(data[0]?.applicationnumber);
  // setMERtype(data[0]?.mertype);
  // setregisteredBy(data[0]?.registeredby);
  // setcaseType(data[0]?.casetype);
  // setcustomerProfile(data[0]?.profile)
  // }, [data])
  // console.log(data[0]?.recevieddate,753);
  // console.log(data,753);
  return (
    <>
      <div
        className="absolute flex flex-col items-center justify-start py-10 z-30 h-full bg-white w-full top-0 right-0"
        style={{ display: `${open ? "flex" : "none"}` }}
      >
        <DialogTitle className="w-full text-center text-black text-5xl font-semibold relative">
          {"Add Medicine"}
          <span
            className="font-extralight absolute right-20 cursor-pointer top-1/2 -translate-y-1/2 "
            onClick={handelClose}
          >
            <Button variant="contained" className="bg-blue-600">
              <i className="ri-arrow-left-line"></i>
            </Button>
          </span>
        </DialogTitle>
        {jsonData && jsonData.length > 0 ? (
          <div className="w-full mt-8 border-t-2 bg-white flex flex-col items-center gap-4 justify-center">
            <table className="table rounded-none">
              {/* head */}
              <thead>
                <tr className="text-blue-800  opacity-100 text-sm">
                  <th></th>
                  <th className="font-semibold">Medicine Name </th>

                  <th className="font-semibold">Stock </th>
                  <th className="font-semibold">KOM </th>
                  <th className="font-semibold">Expire Date </th>
                  <th className="font-semibold">Company</th>
                  <th className="font-semibold">I/U</th>
                  <th className="font-semibold">MRP </th>
                </tr>
              </thead>
              <tbody>
                {jsonData?.map((dets, index) => (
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
                          onClick={() => handleRemove(index)}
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
                    <td>{dets?.stock}</td>
                    <td>{dets?.kom}</td>
                    <td>{dets?.expire}</td>
                    <td>{dets?.company}</td>
                    <td>{dets?.iu}</td>
                    <td>{dets?.mrp}</td>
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
            <Button onClick={handelAddMedicineCsv} variant="outlined" className="text-lg">
            <i className="ri-upload-cloud-2-fill"></i>
            Upload
            </Button>
          </div>
        ) : (
          <form onSubmit={handelSubmit} className="w-full bg-transparent">
            <div className="w-full relative grid gap-6 grid-cols-2 grid-rows-[8] place-items-center place-content-center  rounded-2xl py-4 px-2">
              <TextField
                id="outlined-basic"
                label="Item Name"
                variant="outlined"
                value={itemName}
                onChange={(e) => setitemName(e.target.value)}
                className="w-1/2"
              />
              <span></span>
              <FormControl className="w-1/2">
                <InputLabel id="demo-simple-select-label">KOM</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={kom}
                  label="KOM"
                  onChange={(e) => setkom(e.target.value)}
                >
                  <MenuItem value={"Tablet"}>Tablet</MenuItem>
                  <MenuItem value={"Ornament"}>Ornament</MenuItem>
                  <MenuItem value={"Syrup"}>Syrup</MenuItem>
                  <MenuItem value={"Spray"}>Spray</MenuItem>
                </Select>
              </FormControl>
              <div className="flex flex-col items-center gap-3 justify-start w-full">
              <TextField
                id="outlined-basic"
                label="Batch Number"
                variant="outlined"
                value={batch}
                onChange={(e) => setbatch(e.target.value)}
                className="w-1/2"
                
              />
              <h3 className="text-left w-1/2 text-blue-500 cursor-pointer" onClick={generateBatch}>Generate Batch Id</h3>
              </div>
             
              {/* <TextField  id="outlined-basic" label="Name of the Insurer" variant="outlined" /> */}
              {/* <FormControl className="w-full">
            <InputLabel id="demo-simple-select-label">
              Stock
            </InputLabel>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={gender}
              label="Customer Gender"
              onChange={(e) => setgender(e.target.value)}
            >
              <MenuItem value={"Male"}>Male</MenuItem>
              <MenuItem value={"Female"}>Female</MenuItem>
              <MenuItem value={"Others"}>Others</MenuItem>
            </Select>
          </FormControl> */}
              <TextField
                id="outlined-basic"
                label="Stock"
                variant="outlined"
                onChange={(e) => setstock(e.target.value)}
                value={stock}
                className="w-1/2"
              />

              <div className="flex flex-col w-1/2">
                <h3>Expire Date</h3>
                <TextField
                  id="outlined-basic"
                  variant="outlined"
                  type="date"
                  onChange={(e) => setexpire(e.target.value)}
                  value={expire}
                  className="w-full"
                />
              </div>
              <TextField
                id="outlined-basic"
                label="I/U"
                variant="outlined"
                value={iu}
                onChange={(e) => setiu(e.target.value)}
                type="number"
                className="w-1/2"
              />

              <TextField
                id="outlined-basic"
                label="M.R.P"
                variant="outlined"
                onChange={(e) => setmrp(e.target.value)}
                value={mrp}
                type="number"
                className="w-1/2"
              />
              <TextField
                id="outlined-basic"
                label="Company Name"
                variant="outlined"
                onChange={(e) => setcompany(e.target.value)}
                value={company}
                className="w-1/2"
              />
              <TextField
                id="outlined-basic"
                label="Sales Person Name"
                variant="outlined"
                onChange={(e) => setsalesPerson(e.target.value)}
                value={salesPerson}
                className="w-1/2"
              />
              <div className="flex items-center justify-center gap-4 absolute -bottom-14 left-1/2 -translate-x-1/2">
                <Button
                  className="bg-[#43B140] w-fit   px-6 py-2 hover:bg-[#43B140]"
                  variant="contained"
                  type="submit"
                >
                  UPDATE
                </Button>

                <CsvConvert jsonData={jsonData} setjsonData={setjsonData} />
              </div>
            </div>
          </form>
        )}
      </div>
    </>
  );
};

export default AddInventory;
