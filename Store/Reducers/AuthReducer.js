import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  error: [],
  isAuthenticated: false,
  loading: true,
};

export const AuthReducer = createSlice({
  name: "Smart Pharmacy",
  initialState,
  reducers: {
    isError: (state, action) => {
      state.error.push(action.payload);
    },
    RemoveError: (state, action) => {
      state.error = [];
    },
    adminLogin: (state, action) => {
      state.isAuthenticated = true;
    },
    adminLogout: (state, action) => {
      state.isAuthenticated = false;
    },
    loginSuccess: (state, action) => {
      state.message = true;
    },
    removeMessage: (state, action) => {
      state.message = false;
    },
    getadminSuccess: (state, action) => {
      state.admin = action.payload;
    },
    msgRequest: (state, action) => {
      (state.loading = true), (state.msg = null);
    },
    getmessage: (state, action) => {
      (state.msg = action.payload.message), (state.loading = false);
    },
    addMedicine: (state, action) => {
      (state.medicinedata = action.payload.medicine), (state.loading = false);
    },
    deleteMedicineRequest: (state, action) => {
      state.loading = true;
    },
    deleteMedicineSuccess: (state, action) => {
      (state.loading = false), (state.message = action.payload.message);
    },
    uploadMedicineRequest: (state, action) => {
      state.loading = true;
    },
    uploadMedicineSuccess: (state, action) => {
      (state.loading = false), (state.message = "Medicine Added Successfully");
    },
    getCustomerSuccess: (state, action) => {
      state.customer = action.payload.customer;
    },
    msgFail: (state, action) => {
      (state.loading = false), (state.msg = "Error");
    },
    saveBillSuccess: (state, action) => {
      state.message = action.payload.message;
    },
    uploadMedicineCSVSuccess: (state, action) => {
      (state.loading = false), (state.messagecsv = action.payload.message);
    },
    uploadMedicineCSVClear: (state, action) => {
      (state.loading = true), (state.messagecsv = null);
    },
    getVendorSuccess: (state, action) => {
      state.vendor = action.payload.vendor;
    },
    getPurchaseBillSuccess: (state, action) => {
      state.purchaseBill = action.payload.bills;
    },
    getSalesBillSuccess: (state, action) => {
      state.salesBill = action.payload.bills;
    },
    getSearchSalesSuccess: (state, action) => {
      state.salesSearch = action.payload.customers;
    },
    getSearchPurchaseSuccess: (state, action) => {
      state.purchaseSearch = action.payload.purchase;
    },
    getSearchSalesClear: (state, action) => {
      state.salesSearch = undefined;
    },
    getSearchPurchaseClear: (state, action) => {
      state.salesSearch = undefined;
    },
    editMedicineSuccess: (state, action) => {
      state.message = action.payload.message;
    },
    getStockDetailsSuccess:(state,action)=>{
      state.stocks = action.payload.batch
    },
    clearSuccessMsg: (state, action) => {
      state.message = undefined;
    },
    clearmessage: (state, action) => {
      state.msg = null;
    },
  },
});

export const {
  deleteMedicineRequest,
  deleteMedicineSuccess,
  addMedicine,
  isError,
  RemoveError,
  adminLogin,
  adminLogout,
  loginSuccess,
  removeMessage,
  getadminSuccess,
  getmessage,
  clearmessage,
  msgRequest,
  msgFail,
  uploadMedicineRequest,
  uploadMedicineSuccess,
  getCustomerSuccess,
  saveBillSuccess,
  getVendorSuccess,
  clearSuccessMsg,
  getPurchaseBillSuccess,
  getSalesBillSuccess,
  getSearchSalesSuccess,
  getSearchPurchaseSuccess,
  getSearchSalesClear,
  getSearchPurchaseClear,
  editMedicineSuccess,
  getStockDetailsSuccess,
  uploadMedicineCSVSuccess,
  uploadMedicineCSVClear
} = AuthReducer.actions;
export default AuthReducer.reducer;
