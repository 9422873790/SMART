import React, { useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { IconButton } from "@mui/material";

import DialogTable from "@/Components/Sales/DialogTable";
import {
    Button,
    Dialog,
    DialogContent,
    DialogContentText,
    DialogTitle,
  } from "@mui/material";
import PdfPurchase from "../Purchase/Previous/PdfPurchase";
import PdfPurchaseBill from "./PurchasePdf";
const PurchaseTablePdf = ({ data }) => {
    const [open, setopen] = useState(false);
    const [selectedCustomer, setselectedCustomer] = useState("");
    const [medicines, setmedicines] = useState([])
    const openBill = (id)=>{
console.log(id,431);
console.log(data[id],431);
setselectedCustomer(data[id].purchase);
setmedicines(data[id].medicines);
setopen(true);
    }
  return (
    <>
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell className="font-bold" align="center">Bill Id</TableCell>
            <TableCell className="font-bold" align="center">Purchase Gst</TableCell>
            <TableCell className="font-bold" align="center">Purchase Phone No.</TableCell>
            <TableCell className="font-bold" align="center">Purchase Invoice Amount</TableCell>
            <TableCell className="font-bold" align="center">View Bill</TableCell>
            <TableCell className="font-bold" align="center">Delete Bill</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data?.map((row,id) => (
            <TableRow
              key={id}
              
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell component="th" scope="row" align="left">
                {row?._id}
              </TableCell>

              {row?.purchase?.map((dets) => (
                <>
                  <TableCell align="center">{dets?.gst}</TableCell>
                  <TableCell align="center">{dets?.phone}</TableCell>
                  <TableCell align="center">{dets?.invoiceAmount}</TableCell>
                </>
              ))}
              <TableCell align="center" onClick={()=>openBill(id)}>
                <IconButton
                  aria-label="toggle password visibility"
                  edge="end"
                  className="ease-in duration-1000	"
                >
                  <i className="ri-eye-fill"></i>
                </IconButton>
              </TableCell>
              <TableCell align="center">
                <IconButton
                  aria-label="toggle password visibility"
                  edge="end"
                  className="ease-in duration-1000	"
                >
                 <i className="ri-delete-bin-4-fill"></i>
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
      <Dialog
      open={open}
      onClose={() => setopen(false)}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      maxWidth="xl"
      
    >
      <DialogTitle  id="alert-dialog-title">{"Bill Details"}</DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
         <PdfPurchaseBill selectedCustomer={selectedCustomer} medicines={medicines} setactive={setopen}/>
        </DialogContentText>
      </DialogContent>
    </Dialog>
    </>
  );
};
export default PurchaseTablePdf;
