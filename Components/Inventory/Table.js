"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import EditDialog from "./EditDialog";
import { useSelector } from "react-redux";

const Table = ({ data }) => {
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState("asc");
  const [edit, setedit] = useState("");
  const [searching, setsearching] = useState("");
  const [searchData, setsearchData] = useState([]);
  const handleSort = (column) => {
    if (sortColumn === column) {
      // If the same column is clicked, reverse the sorting direction
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      // If a new column is clicked, set it as the new sorting column and set the direction to 'asc'
      setSortColumn(column);
      setSortDirection("asc");
    }
  };

  // Sort the data based on the sorting criteria
  const sortedData = data
    ? [...data].sort((a, b) => {
        if (sortDirection === "asc") {
          if (sortColumn === "expire") {
            // Convert the date strings to Date objects for proper comparison
            return new Date(a[sortColumn]) - new Date(b[sortColumn]);
          } else {
            // For other columns, perform numeric or string comparison as before
            return a[sortColumn] - b[sortColumn];
          }
        } else {
          if (sortColumn === "expire") {
            // Convert the date strings to Date objects for proper comparison
            return new Date(b[sortColumn]) - new Date(a[sortColumn]);
          } else {
            // For other columns, perform numeric or string comparison as before
            return b[sortColumn] - a[sortColumn];
          }
        }
      })
    : [];

  const handelSearch = (e) => {
    const searchQuery = e.target.value.toLowerCase();
    const filteredItems = sortedData.filter((dets) =>
      dets.itemName.toLowerCase().includes(searchQuery)
    );
    setsearchData(filteredItems);
    setsearching(e.target.value);
  };
  const { message } = useSelector((state) => state.AuthReducer);
  useEffect(() => {}, [message]);

  return (
    <>
      <div className="w-full ">
        <div className="text-sm breadcrumbs ">
          <ul>
            <li>
              <Link
                href={"/admin/dashboard"}
                className="flex items-center justify-center gap-1"
              >
                {/* <i className="ri-dashboard-line text-base"></i> */}
                Dashboard
              </Link>
            </li>
            <li>
              <Link href={"/admin/inventory"}>Inventory</Link>
            </li>
          </ul>
        </div>
        <h1 className="text-2xl font-semibold mt-4">Inventory</h1>
        <div className="w-full mt-4 shadow-sm p-6 flex bg-white items-end justify-start">
          <i className="ri-search-line text-end"></i>
          <input
            type="search"
            onChange={(e) => handelSearch(e)}
            placeholder="Search by medicine name "
            className="w-[70%] px-4  pt-4 outline-none     "
          />
        </div>
      </div>
      <div className="w-full  bg-white">
        <table className="table rounded-none">
          {/* head */}
          <thead>
            <tr className="text-blue-800  opacity-100 text-sm">
              <th
                className="font-semibold"
                onClick={() => handleSort("itemName")}
              >
                Medicine Name{" "}
                {sortColumn === "itemName" ? (
                  sortDirection === "asc" ? (
                    <i className="ri-arrow-up-circle-fill text-xl"></i>
                  ) : (
                    <i className="ri-arrow-down-circle-fill text-xl"></i>
                  )
                ) : (
                  <>
                    <i className="ri-arrow-up-circle-fill text-xl"></i>{" "}
                    <i className="ri-arrow-down-circle-fill text-xl"></i>
                  </>
                )}
              </th>
              <th className="font-semibold" onClick={() => handleSort("mrp")}>
                Mrp.{" "}
                {sortColumn === "mrp" ? (
                  sortDirection === "asc" ? (
                    <i className="ri-arrow-up-circle-fill text-xl"></i>
                  ) : (
                    <i className="ri-arrow-down-circle-fill text-xl"></i>
                  )
                ) : (
                  <>
                    <i className="ri-arrow-up-circle-fill text-xl"></i>{" "}
                    <i className="ri-arrow-down-circle-fill text-xl"></i>
                  </>
                )}
              </th>
              <th className="font-semibold" onClick={() => handleSort("stock")}>
                Stock{" "}
                {sortColumn === "stock" ? (
                  sortDirection === "asc" ? (
                    <i className="ri-arrow-up-circle-fill text-xl"></i>
                  ) : (
                    <i className="ri-arrow-down-circle-fill text-xl"></i>
                  )
                ) : (
                  <>
                    <i className="ri-arrow-up-circle-fill text-xl"></i>{" "}
                    <i className="ri-arrow-down-circle-fill text-xl"></i>
                  </>
                )}
              </th>
              <th className="font-semibold" onClick={() => handleSort("kom")}>
                KOM{" "}
                {sortColumn === "kom" ? (
                  sortDirection === "asc" ? (
                    <i className="ri-arrow-up-circle-fill text-xl"></i>
                  ) : (
                    <i className="ri-arrow-down-circle-fill text-xl"></i>
                  )
                ) : (
                  <>
                    <i className="ri-arrow-up-circle-fill text-xl"></i>{" "}
                    <i className="ri-arrow-down-circle-fill text-xl"></i>
                  </>
                )}
              </th>
              <th
                className="font-semibold"
                onClick={() => handleSort("expire")}
              >
                Expire Date{" "}
                {sortColumn === "expire" ? (
                  sortDirection === "asc" ? (
                    <i className="ri-arrow-up-circle-fill text-xl"></i>
                  ) : (
                    <i className="ri-arrow-down-circle-fill text-xl"></i>
                  )
                ) : (
                  <>
                    <i className="ri-arrow-up-circle-fill text-xl"></i>{" "}
                    <i className="ri-arrow-down-circle-fill text-xl"></i>
                  </>
                )}
              </th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}
            {searchData && searchData.length > 0 ? (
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
                          {/* <div className="text-sm opacity-50">{dets?.company}</div> */}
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
                          {/* <div className="text-sm opacity-50">{dets?.company}</div> */}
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
            )}
          </tbody>
        </table>
      </div>
      <EditDialog data={data ? data[edit] : ""} />
    </>
  );
};

export default Table;
