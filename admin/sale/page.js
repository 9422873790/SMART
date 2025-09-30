import Nav from "@/Components/Nav/Nav";
import Details from "@/Components/Sales/Details";
import Sidebar from "@/Components/Sidebar";
import React from "react";

const page = () => {
  return (
    <>
      {" "}
      <Nav />
      <div
        className="flex w-full"
        style={{ height: "calc(100vh - 7vh)" }}
      >
        {/* <Sidebar/> */}
        <Details />
      </div>
    </>
  );
};

export default page;
