"use client";
import { getSalesBill } from '@/Store/Action/Sales';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import SalesBillTable from './SalesBillTable';

const SalesBills = () => {
  const {salesBill} = useSelector((state)=>state.AuthReducer);
    const dispatch = useDispatch();
    useEffect(() => {
     dispatch(getSalesBill());
    }, [])
    console.log(salesBill,413);
  return (
    <>
    <div className="w-full h-full p-8">
        <SalesBillTable data={salesBill}/> 
    </div>
    </>
  )
}

export default SalesBills