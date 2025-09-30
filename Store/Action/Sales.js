import axios from "@/Axios/axios.js";
import {
  editMedicineSuccess,
  getCustomerSuccess,
  getPurchaseBillSuccess,
  getSalesBillSuccess,
  getSearchPurchaseSuccess,
  getSearchSalesSuccess,
  getStockDetailsSuccess,
  getVendorSuccess,
  getmessage,
  saveBillSuccess,
} from "../Reducers/AuthReducer";

export const AddCustomer = (info) => async (dispatch) => {
  try {
    const { data } = await axios.post("/admin/add/sales/customer", info);
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};
export const getCustomer = () => async (dispatch) => {
  try {
    const { data } = await axios.get("/admin/get/all/customer");
    dispatch(getCustomerSuccess(data));
  } catch (error) {
    console.log(error);
  }
};
// ------------------------ Search Sales ----------------------------------------- //
export const searchSales = (value) => async (dispatch) => {
  try {
    const { data } = await axios.post(`/admin/search/sales/${value}`);
    dispatch(getSearchSalesSuccess(data));
  } catch (error) {}
};
export const saveBill = (id, info) => async (dispatch) => {
  try {
    const { data } = await axios.post(`/admin/add/medicine/${id}`, info);
    console.log(data);
    console.log(data, 7896);
    dispatch(saveBillSuccess(data));
  } catch (error) {
    console.log(error);
  }
};

export const NewPurchase = (info) => async (dispatch) => {
  try {
    const { data } = await axios.post("/admin/add/new/purchase", info);
    dispatch(saveBillSuccess(data));
  } catch (error) {
    console.log(error);
  }
};

export const GetVendor = () => async (dispatch) => {
  try {
    const { data } = await axios.get("/admin/get/all/vendor");
    dispatch(getVendorSuccess(data));
  } catch (error) {
    console.log(error);
  }
};
export const saveBillPurchase = (id, info) => async (dispatch) => {
  try {
    const { data } = await axios.post(
      `/admin/add/purchase/medicine/${id}`,
      info
    );
    dispatch(saveBillSuccess(data));
  } catch (error) {
    console.log(error);
  }
};
// -------------------------------- Search Purchase ------------------------------------ // ==
export const searchPurchase = (value) => async (dispatch) => {
  try {
    const { data } = await axios.post(`/admin/search/purchase/${value}`);
    dispatch(getSearchPurchaseSuccess(data));
  } catch (error) {}
};
// ----------------------------- BILLS --------------------------------------- //

export const getSalesBill = () => async (dispatch) => {
  try {
    const { data } = await axios.post("/admin/get/sales/bills");
    dispatch(getSalesBillSuccess(data));
  } catch (error) {
    console.log(error);
  }
};
//  PURCHASE BILLS //
export const getPurchaseBill = () => async (dispatch) => {
  try {
    const { data } = await axios.post("/admin/get/purchase/bills");
    dispatch(getPurchaseBillSuccess(data));
  } catch (error) {
    console.log(error);
  }
};

// Edit Medicine Data

export const EditMedicine = (id,info)=>async(dispatch,getState)=>{
  try {
    const {data} = await axios.post(`/admin/edit/medicine/${id}`,info);
    dispatch(editMedicineSuccess(data));
  } catch (error) {
    console.log(error);
  }
}

// BATCH DATA & STOCKS
export const getStock = ()=>async(dispatch)=>{
  try {
    const {data} = await axios.post("/admin/get/batch/medicine");
    console.log(data);
   dispatch(getStockDetailsSuccess(data));
  } catch (error) {
    console.log(error);
  }
}