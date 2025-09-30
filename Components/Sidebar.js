"use client";
import { signoutadmin } from "@/Store/Action/Auth";
import { Button } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { useDispatch } from "react-redux";
import {
  Accordion,
  AccordionHeader,
  AccordionBody,
} from "@material-tailwind/react";
const Sidebar = () => {
  const [open, setOpen] = React.useState(0);

  const handleOpen = (value) => setOpen(open === value ? 0 : value);
  const dispatch = useDispatch();
  const router = useRouter();
  const handelLogout = () => {
    dispatch(signoutadmin());
    router.push("/admin/Auth");
  };
  function Icon({ id, open }) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 20 20"
        strokeWidth={2}
        stroke="currentColor"
        className={`${
          id === open ? "rotate-180" : ""
        } h-3 w-3h-3 transition-transform`}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 8.25l-7.5 7.5-7.5-7.5"
        />
      </svg>
    );
  }
  //  bg-[#1e2a36]
  return (
    <div className="flex flex-col h-full w-[16.4%] bg-gray-100 text-black">
      <Link href={"/admin/dashboard"}>
        <div className="flex bg-gray-400 h-14 gap-4 items-center">
          <div className="flex text-xl  items-center justify-center h-full w-12 bg-[#7165bc]">
            <img src="/home.png" className="h-1/2" alt="" />
          </div>
          <h1 className="text-base font-semibold">DASHBOARD</h1>
        </div>
      </Link>
      <Link href={"/admin/inventory"}>
        <div
          className="flex h-14 gap-4 items-center"
          style={{
            border: "1px solid black",
            borderLeft: "none",
            borderRight: "none",
          }}
        >
          <div
            className="flex text-xl  items-center justify-center h-full w-12  border-r-[1px]
     "
            style={{ borderColor: "black" }}
          >
            <img src="/Inventory.png" className="h-1/2" alt="" />
          </div>
          <h1 className="text-base font-semibold">INVENTORY</h1>
          <i className="ri-arrow-right-s-line ml-auto mr-10"></i>
        </div>
      </Link>
      <Accordion
        className="p-0"
        open={open === 2}
        style={{
          border: "1px solid black",
          borderTop: "none",
          borderLeft: "none",
          borderRight: "none",
        }}
        icon={<Icon id={2} open={open} />}
      >
        <AccordionHeader className="p-0 pr-4" onClick={() => handleOpen(2)}>
          <div className="flex h-14 gap-4 w-full items-center">
            <div
              className="flex text-xl  items-center justify-center h-full w-12  border-r-[1px]
     "
              style={{ borderColor: "black" }}
            >
              <img src="/Cart.png" className="h-1/2" alt="" />
            </div>
            <h1 className="text-base font-semibold">SALE</h1>
          </div>
        </AccordionHeader>
        <AccordionBody className="flex flex-col items-center justify-center p-0 cursor-pointer">
          <label
            className="p-2  w-full text-center bg-gray-300 cursor-pointer"
            onClick={() => router.push("/admin/sale")}
          >
            New Sale
          </label>
          <label
            className="p-2  w-full text-center bg-gray-300 cursor-pointer"
            onClick={() => router.push("/admin/sale/previous")}
          >
            Previous Sales
          </label>
        </AccordionBody>
      </Accordion>

      {/* <Link href={"/admin/purchase"}>
        <div
          className="flex h-14 gap-4 items-center"
          style={{
            border: "1px solid black",
            borderTop: "none",
            borderLeft: "none",
            borderRight: "none",
          }}
        >
          <div
            className="flex text-xl  items-center justify-center h-full w-12  border-r-[1px]
     "
            style={{ borderColor: "black" }}
          >
            <img src="/layout.png" className="h-1/2" alt="" />
          </div>
          <h1 className="text-base font-semibold">Purchase</h1>
        </div>
      </Link> */}
      <Accordion
        className="p-0"
        open={open === 3}
        style={{
          border: "1px solid black",
          borderTop: "none",
          borderLeft: "none",
          borderRight: "none",
        }}
        icon={<Icon id={3} open={open} />}
      >
        <AccordionHeader className="p-0 pr-4" onClick={() => handleOpen(3)}>
          <div className="flex h-14 gap-4 w-full items-center">
            <div
              className="flex text-xl  items-center justify-center h-full w-12  border-r-[1px]
     "
              style={{ borderColor: "black" }}
            >
              <img src="/layout.png" className="h-1/2" alt="" />
            </div>
            <h1 className="text-base font-semibold">PURCHASE</h1>
          </div>
        </AccordionHeader>
        <AccordionBody className="flex flex-col items-center justify-center p-0 cursor-pointer">
          <label
            className="p-2  w-full text-center bg-gray-300 cursor-pointer"
            onClick={() => router.push("/admin/purchase")}
          >
            New Purchase
          </label>

          <label
            className="p-2  w-full text-center bg-gray-300 cursor-pointer"
            onClick={() => router.push("/admin/purchase/previous")}
          >
            Previous Purchase
          </label>
        </AccordionBody>
      </Accordion>
      <Accordion
        className="p-0"
        open={open === 4}
        style={{
          border: "1px solid black",
          borderTop: "none",
          borderLeft: "none",
          borderRight: "none",
        }}
        icon={<Icon id={4} open={open} />}
      >
        <AccordionHeader className="p-0 pr-4" onClick={() => handleOpen(4)}>
          <div className="flex h-14 gap-4 w-full items-center">
            <div
              className="flex text-xl  items-center justify-center h-full w-12  border-r-[1px]
     "
              style={{ borderColor: "black" }}
            >
              <img src="/receipt.png" className="h-1/2" alt="" />
            </div>
            <h1 className="text-base font-semibold">Bills</h1>
          </div>
        </AccordionHeader>
        <AccordionBody className="flex flex-col items-center justify-center p-0 cursor-pointer">
          <label
            className="p-2  w-full text-center bg-gray-300 cursor-pointer"
            onClick={() => router.push("/admin/bill/sales")}
          >
            Sales Bills
          </label>

          <label
            className="p-2  w-full text-center bg-gray-300 cursor-pointer"
            onClick={() => router.push("/admin/bill/purchase")}
          >
            Purchase Bills
          </label>
        </AccordionBody>
      </Accordion>
      <div
        className="flex h-14 gap-4 items-center"
        style={{
          border: "1px solid black",
          borderTop: "none",
          borderLeft: "none",
          borderRight: "none",
        }}
      >
        <div
          className="flex text-xl  items-center justify-center h-full w-12  border-r-[1px]
     "
          style={{ borderColor: "black" }}
        >
          <img src="/Report.png" className="h-1/2" alt="" />
        </div>
        <h1 className="text-base font-semibold">REPORT</h1>
      </div>
      <div
        className="flex h-14 gap-4 items-center"
        style={{
          border: "1px solid black",
          borderTop: "none",
          borderLeft: "none",
          borderRight: "none",
        }}
      >
        <div
          className="flex text-xl  items-center justify-center h-full w-12  border-r-[1px]
     "
          style={{ borderColor: "black" }}
        >
          <img src="/User.png" className="h-1/2" alt="" />
        </div>
        <h1 className="text-base font-semibold">MANAGEMENT</h1>
        <i className="ri-arrow-right-s-line ml-auto mr-10"></i>
      </div>
      <div
        className="flex h-14 gap-4 items-center"
        style={{
          border: "1px solid black",
          borderTop: "none",
          borderLeft: "none",
          borderRight: "none",
        }}
      >
        <div
          className="flex text-xl  items-center justify-center h-full w-12  border-r-[1px]
     "
          style={{ borderColor: "black" }}
        >
          <img src="/setting.gif" className="h-1/2" alt="" />
        </div>
        <h1 className="text-base font-semibold">PREFRENCE</h1>
        <i className="ri-arrow-right-s-line ml-auto mr-10"></i>
      </div>
      <div className="flex items-center justify-between px-4 py-2 text-gray-500 font-bold  mt-auto bg-black">
        <i onClick={handelLogout} className="ri-shut-down-line"></i>
        <h1>About Us</h1>
      </div>
      {/* <Button onClick={handellogout} variant='contained' className='bg-blue-600 text-white'>Log out</Button> */}
    </div>
  );
};

export default Sidebar;
