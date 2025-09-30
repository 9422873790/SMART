"use client";

import { store } from '@/Store/store';
import React from 'react'
import { Provider } from 'react-redux'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'remixicon/fonts/remixicon.css';

const Wrapper = ({children}) => {
  return (
    <>
 <Provider  store={store}>

        {children}
        <ToastContainer />
        </Provider>
    </>
  )
}

export default Wrapper