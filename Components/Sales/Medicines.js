"use client";
import { AddCircleTwoTone } from "@mui/icons-material";
import { Button } from "@mui/material";
import React, { useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { useDispatch, useSelector } from "react-redux";
import DialogTable from "./DialogTable";
import { getAllMedicine } from "@/Store/Action/Auth";
import TotalTable from "./TotalTable";
const Medicines = ({ open, setopen }) => {
  const [view, setview] = useState(false);
  const [medicines, setmedicines] = useState([]);
  const { medicinedata, loading, message } = useSelector(
    (state) => state.AuthReducer
  );
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getAllMedicine());
  }, [])
  const handleAddMedicine = (selectedMedicine) => {
    setmedicines((prevMedicines) => [...prevMedicines, selectedMedicine]);
  };
  console.log(medicines,456321);
  return (
    <>
      <div className="h-full w-full ">
        <div className="flex w-full items-center justify-between p-6">
          <Button
            onClick={() => setview(true)}
            variant="contained"
            className="bg-gradient-to-r from-cyan-500 to-blue-500"
          >
            Add Medicines <AddCircleTwoTone className="ml-2" />
          </Button>
          <Button
            onClick={() => setopen(false)}
            variant="contained"
            className="bg-blue-600"
          >
            <i className="ri-arrow-left-line"></i>
          </Button>
        </div>
        <TotalTable data={medicines}/>
      </div>

      <Dialog
        open={view}
        onClose={() => setview(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        maxWidth="xl"
      >
        <DialogTitle id="alert-dialog-title">
          {"Add Medicines"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
          <DialogTable data={medicinedata} onAddMedicine={handleAddMedicine} setview={setview}/>
          </DialogContentText>
        </DialogContent>
  
      </Dialog>
    </>
  );
};

export default Medicines;
