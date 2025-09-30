"use client";
import { getPurchaseBill, getSalesBill } from '@/Store/Action/Sales';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';

import PurchaseTablePdf from './PurchaseTable';

const PurchaseBills = () => {
    const dispatch = useDispatch();
    const {purchaseBill} = useSelector((state)=>state.AuthReducer);
    useEffect(() => {
     dispatch(getPurchaseBill());
    }, [])
    console.log(purchaseBill,431);
  return (
    <>
    <div className="w-full h-full p-8">
       <PurchaseTablePdf data={purchaseBill}/>
    </div>
    </>
  )
}

export default PurchaseBills