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
import { EditMedicine } from "@/Store/Action/Sales";
import { toast } from "react-toastify";
const EditDialog = ({data}) => {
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
const closeButton = useRef();
const {message} = useSelector((state)=>state.AuthReducer);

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
      };
      dispatch(EditMedicine(data?._id,info));
      closeButton.current.click()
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
console.log(data,740);
  useEffect(() => {
    if (offline?.length > 0) {
    }
    // if(message)
    // {
    //     toast.success(message)
    // }


  }, [message]);

  
  // // Update the state with the converted date
  // const handleExpireChange = (e) => {
  //   const inputDate = data?.expire;
  //   const yyyyMMddDate = convertDateToYYYYMMDD(inputDate);
  //   setexpire(yyyyMMddDate);
  // };

useEffect(() => {
    setitemName(data?.itemName);
    setkom(data?.kom);
    setiu(data?.iu);
    setcompany(data?.company);
     setexpire(data?.expire)
    setmrp(data?.mrp);
    setstock(data?.stock)
}, [data])

  return (
    <dialog id="my_modal_3" className="modal">
      <div className="modal-box">
        <form method="dialog">
          <button ref={closeButton} className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
            ✕
          </button>
        </form>
        <div className="flex flex-col items-center justify-start py-10 h-full w-full relative">
          <DialogTitle className="w-full text-center text-black text-5xl font-semibold relative">
            {"Edit Medicine"}
            <span
              className="font-extralight absolute right-20 cursor-pointer top-1/2 -translate-y-1/2 "
              onClick={() => setOpen(false)}
            ></span>
          </DialogTitle>
          <form onSubmit={handelSubmit} className="w-full bg-transparent">
            <div className="w-full relative grid gap-6 grid-cols-2 grid-rows-[8] place-items-center place-content-center  rounded-2xl py-4 px-2">
              <TextField
                id="outlined-basic"
                label="Item Name"
                variant="outlined"
                value={itemName}
                onChange={(e) => setitemName(e.target.value)}
                className="w-full"
              />
              {/*               
              <FormControl className="w-full relative">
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
              </FormControl> */}
              <select
                className="select select-bordered w-full max-w-xs"
                onChange={(e) => setkom(e.target.value)}
                value={kom}
              >
                <option disabled selected>
                  KOM
                </option>
                <option value={"Tablet"}>Tablet</option>
                <option value={"Ornament"}>Ornament</option>
                <option value={"Syrup"}>Syrup</option>
                <option value={"Spray"}>Spray</option>
              </select>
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
                className="w-full"
              />

              <div className="flex flex-col w-full">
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
                className="w-full"
              />

              <TextField
                id="outlined-basic"
                label="M.R.P"
                variant="outlined"
                onChange={(e) => setmrp(e.target.value)}
                value={mrp}
                type="number"
                className="w-full"
              />
              <TextField
                id="outlined-basic"
                label="Company Name"
                variant="outlined"
                onChange={(e) => setcompany(e.target.value)}
                value={company}
                className="w-full"
              />
              {/* <TextField
                id="outlined-basic"
                label="Sales Person Name"
                variant="outlined"
                onChange={(e) => setsalesPerson(e.target.value)}
                value={salesPerson}
                className="w-full"
              /> */}
<span></span>
              <Button
                className="bg-[#43B140] w-fit  px-6 py-2 hover:bg-[#43B140]"
                variant="contained"
                type="submit"
              >
                UPDATE
              </Button>
            </div>
          </form>
        </div>
      </div>
    </dialog>
  );
};

export default EditDialog;
