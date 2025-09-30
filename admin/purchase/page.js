import Nav from "@/Components/Nav/Nav";
import Purchase from "@/Components/Purchase/Purchase";

import Sidebar from "@/Components/Sidebar";

import React from "react";

const page = () => {
  return (
    <>
      {" "}
      <Nav />
      <div
        className="flex  w-full relative"
        style={{ height: "calc(100vh - 2vh)" }}
      >
        {/* <Sidebar /> */}
        <Purchase/>
      </div>
    </>
  );
};

export default page;

