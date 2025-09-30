"use client";
import React, { useRef, useState } from "react";
import Papa from "papaparse";
import { Button } from "@mui/material";

const CsvConvert = ({jsonData,setjsonData}) => {
  // const [jsonData, setJsonData] = useState([]);
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      Papa.parse(file, {
        header: true,
        dynamicTyping: true,
        complete: (result) => {
          const results = result.data?.filter(element => {
            return element?.itemName !== null;
          });
  
          setjsonData(results);
        },
      });
    }
  };

  const handleButtonClick = () => {
    // Trigger the file input when the button is clicked
    fileInputRef.current.click();
  };
  return (
    <div>
      {/* <Button
        variant="contained"
        className="bg-gradient-to-r from-cyan-500 to-blue-500"
        onClick={handleButtonClick}
      >
        Choose CSV File
      </Button> */}
      <Button variant="outlined" onClick={handleButtonClick}><img className="h-6 w-6 object-contain" src="/csv.png" alt="" /> Upload CSV</Button>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".csv"
        style={{ display: "none" }} // Hide the input field
      />
    
    </div>
  );
};

export default CsvConvert;
