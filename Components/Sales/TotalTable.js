import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";



export default function TotalTable({ data }) {
    const TAX_RATE = 0.07;

function priceRow(qty, unit) {
  return qty * unit;
}

  // Calculate the subtotal
  const invoiceSubtotal = data.reduce((total, row) => {
    const qty = parseInt(row.stock); // Assuming stock is a number
    const unit = parseFloat(row.mrp); // Assuming mrp is a number
    return total + priceRow(qty, unit);
  }, 0);

  // Calculate taxes
  const invoiceTaxes = TAX_RATE * invoiceSubtotal;

  // Calculate the total
  const invoiceTotal = invoiceTaxes + invoiceSubtotal;
  return (
    <TableContainer component={Paper} className="w-[80%] h-fit mt-6">
      <Table sx={{ width: "100%" }} aria-label="spanning table">
        <TableHead>
          <TableRow>
            <TableCell align="center" colSpan={3}>
              Details
            </TableCell>
            <TableCell align="right">Price</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Desc</TableCell>
            <TableCell align="right">Qty.</TableCell>
            <TableCell align="right">Unit</TableCell>
            <TableCell align="right">Sum</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row) => (
            <TableRow key={row?._id}>
              <TableCell>{row?.itemName}</TableCell>
              <TableCell align="right">{row?.stock}</TableCell>
              <TableCell align="right">{row?.iu}</TableCell>
              <TableCell align="right">{row?.mrp}</TableCell>
              {/* <TableCell align="right">
                {priceRow(parseInt(row.stock), parseFloat(row.mrp)).toFixed(2)}
              </TableCell> */}
            </TableRow>
          ))}
     <TableRow>
            <TableCell rowSpan={3} />
            <TableCell colSpan={2}>Subtotal</TableCell>
            <TableCell align="right">
              {invoiceSubtotal.toFixed(2)} {/* Assuming 2 decimal places */}
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Tax</TableCell>
            <TableCell align="right">{`${(TAX_RATE * 100).toFixed(0)} %`}</TableCell>
            <TableCell align="right">
              {invoiceTaxes.toFixed(2)} {/* Assuming 2 decimal places */}
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell colSpan={2}>Total</TableCell>
            <TableCell align="right">
              {invoiceTotal.toFixed(2)} {/* Assuming 2 decimal places */}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
}
