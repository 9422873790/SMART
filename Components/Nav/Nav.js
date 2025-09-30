import React from 'react'
import Sidebar from '../Sidebar'
import Link from 'next/link'

const Nav = () => {
  return (
  <>
  {/* <div className="w-full flex fixed top-0 left-0  items-center justify-between bg-gray-200">
    <div className="flex items-center justify-center gap-4">
        <div className="flex items-center gap-2 p-4 px-12 bg-[#29a9b0] w-fit">
            <img className='h-6 w-6 object-contain' src={"/medicalbriefcase.png"} alt="" />
            <h1 className='text-white font-semibold'>Smart Pharmacy</h1>
        </div>
        <i className="ri-menu-line text-xl cursor-pointer"></i>
        <div className="flex items-center justify-center cursor-pointer h-10 w-10 bg-gray-300  rounded-full">
        <i className="ri-search-line text-xl  rounded-full"></i>
            
             </div>
    </div>
    <div className="flex bg-gray-200 gap-1 rounded-3xl py-1 px-3 text-gray-400 mr-6">
    <i className="ri-user-3-fill"></i>
    <h3>Garvit Jain</h3>
    <i className="ri-arrow-down-s-line"></i>
    </div>
  </div> */}
  <div className="navbar shadow-md relative z-50">
  <div className="flex-1">
    <a className="btn btn-ghost normal-case text-xl">Smart Pharmacy</a>
    <div className="flex items-center gap-4 ml-6">
  <Link href={"/admin/dashboard"}>
  <div className="dropdown dropdown-bottom">
      <label tabIndex={0} >
        <div className="indicator h-fit w-fit p-2 bg-gray-100 cursor-pointer rounded-xl flex items-center justify-center gap-2">
        <i className="ri-dashboard-line"></i> Dashboard
        </div>
      </label>
      {/* <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow  rounded-b-box w-40 bg-gray-200">
        <li>
          <Link href={"/admin/sale"} className="justify-between">
            New Sales
            
          </Link>
        </li>
        <li><a>Return</a></li>
        
      </ul> */}
    </div>
  </Link>
  <Link href={"/admin/inventory"}>
  <div className="dropdown dropdown-bottom">
      <label tabIndex={0} >
      <div className="indicator h-fit w-fit p-2 bg-gray-100 cursor-pointer rounded-xl  flex items-center justify-center gap-2">
      <img src="/Inventory.png" className='h-4 w-4 object-contain' alt="" />

          Inventory
        </div>
      </label>
      {/* <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow  rounded-b-box w-40 bg-gray-200">
        <li>
          <a className="justify-between">
            Sales Bill
            
          </a>
        </li>
        <li><a>Purchase Bill</a></li>
        
      </ul> */}
    </div>
  </Link>
   
    <div className="dropdown dropdown-bottom">
      <label tabIndex={0} >
        <div className="indicator h-fit w-fit p-2 bg-gray-100 cursor-pointer rounded-xl flex items-center justify-center gap-2">
         <img src="/cart.png" className='h-4 w-4 object-contain' alt="" /> Sales
        </div>
      </label>
      <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow  rounded-b-box w-40 bg-gray-200">
        <li>
          <Link href={"/admin/sale"} className="justify-between">
            New Sales
            
          </Link>
        </li>
        <li><a>Return</a></li>
        
      </ul>
    </div>
    <div className="dropdown dropdown-bottom">
    <label tabIndex={0} >
        <div className="indicator h-fit w-fit p-2 bg-gray-100 cursor-pointer rounded-xl  flex items-center justify-center gap-2">
         <img src="/purchase.png" className='h-4 w-4 object-contain' alt="" /> Purchase
        </div>
      </label>
      <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow  rounded-b-box w-40 bg-gray-200">
        <li>
          <Link href={"/admin/purchase"} className="justify-between">
            New Purchase
            
          </Link>
        </li>
        <li><a>Return</a></li>
        
      </ul>
    </div>
    <div className="dropdown dropdown-bottom">
      <label tabIndex={0} >
      <div className="indicator h-fit w-fit p-2 bg-gray-100 cursor-pointer rounded-xl  flex items-center justify-center gap-2">
<img src="/receipt.png" className='h-4 w-4 object-contain' alt="" />
          Bills
        </div>
      </label>
      <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow  rounded-b-box w-40 bg-gray-200">
        <li>
          <Link href={"/admin/bill/sales"} className="justify-between">
            Sales Bill
            
          </Link>
        </li>
        <li><Link href={"/admin/bill/purchase"}>Purchase Bill</Link></li>
        
      </ul>
    </div>
 
  </div>
  </div>

  <div className="flex-none">
    <div className="dropdown dropdown-end">
      <label tabIndex={0} className="btn btn-ghost btn-circle">
        <div className="indicator">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
          <span className="badge badge-sm indicator-item">8</span>
        </div>
      </label>
      <div tabIndex={0} className="mt-3 z-[1] card card-compact dropdown-content w-52 bg-base-100 shadow">
        <div className="card-body">
          <span className="font-bold text-lg">8 Items</span>
          <span className="text-info">Subtotal: $999</span>
          <div className="card-actions">
            <button className="btn btn-primary btn-block">View cart</button>
          </div>
        </div>
      </div>
    </div>
    <div className="dropdown dropdown-end">
      <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img src="/images/stock/photo-1534528741775-53994a69daeb.jpg" />
        </div>
      </label>
      <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
        <li>
          <a className="justify-between">
            Profile
            <span className="badge">New</span>
          </a>
        </li>
        <li><a>Settings</a></li>
        <li><a>Logout</a></li>
      </ul>
    </div>
  </div>
</div>
  {/* <Sidebar/> */}
  </>
  )
}

export default Nav