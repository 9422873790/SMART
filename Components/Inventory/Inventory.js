"use client";
import React, { useEffect, useState } from "react";
import EnhancedTable from "../NewTable";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import AddInventory from "./AddInventory";
import { useDispatch, useSelector } from "react-redux";
import {
  AddMedicine,
  deleteMedicine,
  getAllMedicine,
} from "@/Store/Action/Auth";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import MuiAlert from "@mui/material/Alert";
import { v4 as uuidv4 } from "uuid";
import Table from "./Table";
import { clearSuccessMsg } from "@/Store/Reducers/AuthReducer";
import { toast } from "react-toastify";

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const Inventory = () => {
  const [open, setopen] = useState(false);
  const [openmsg, setopenmsg] = useState(false);
  const { medicinedata, loading, message } = useSelector(
    (state) => state.AuthReducer
  );
  const dispatch = useDispatch();
  const [data, setdata] = useState([]);
  useEffect(() => {
    dispatch(getAllMedicine());
    if (message) {
      toast.success(message);
      dispatch(clearSuccessMsg());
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
    <div className="w-full h-full  p-6 bg-gray-100 flex flex-col items-end justify-start relative">
      {/* <Button
        variant="contained"
        className="mt-10 ml-auto"
        onClick={() => setopen(true)}
        style={{ backgroundColor: "rgb(41 169 176)" }}
      >
        Add Medicines <AddIcon />
      </Button> */}
      {/* {data && data.length > 0 ? (
        <EnhancedTable
          data={navigator.onLine ? medicinedata : data}
          setdata={setdata}
        />
      ) : (
        <span className="loading loading-dots loading-lg"></span>
      )} */}

      <Table data={navigator.onLine ? medicinedata : data} />
      <AddInventory
        open={open}
        setOpen={setopen}
        data={data}
        setdata={setdata}
      />
      {/* <Snackbar open={openmsg} autoHideDuration={6000} onClose={setopenmsg}>
        <Alert onClose={setopenmsg} severity="success" sx={{ width: "100%" }}>
          {message}
        </Alert>
      </Snackbar> */}
    </div>
  );
};

export default Inventory;
