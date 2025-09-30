import axios from "@/Axios/axios.js";
import { getmessage, getadminSuccess, isError, loginSuccess, adminLogin, adminLogout, addMedicine, deleteMedicineRequest, deleteMedicineSuccess, uploadMedicineRequest, uploadMedicineSuccess, uploadMedicineCSVSuccess } from "../Reducers/AuthReducer";


export const getadmin = () => async (dispatch, getState) => {
  try {
    const { data } = await axios.get(`/admin/admin`);
    dispatch(adminLogin());
    dispatch(getadminSuccess(data));
  } catch (error) {}
};
export const signinadmin = (info) => async (dispatch, getState) => {
  try {
    console.log("Start");
    const { data } = await axios.post(`/admin/signin`, info);

    dispatch(adminLogin());
  } catch (error) {
    dispatch(isError(error.response.data.message));
  }
};
export const signoutadmin = () => async (dispatch, getState) => {
  try {
    const { data } = await axios.post(`/admin/signout`);

    dispatch(adminLogout());
  } catch (error) {
    // console.log(error.response.data.message);
  }
};
export const forgetPassword = (email) => async (dispatch, getState) => {
  try {
    const { data } = await axios.post(`/admin/internadmin/sendmail`, email);
    dispatch(loginSuccess());
  } catch (error) {
    dispatch(isError(error.response.data.message));
  }
};

export const changePassword = (id, password) => async (dispatch, getState) => {
  try {
    const { data } = await axios.post(`/admin/forgetlink/${id}`, password);
    dispatch(loginSuccess());
    //  console.log(data);
  } catch (error) {
    // console.log(error);
    dispatch(isError(error.response.data.message));
  }
};
export const registeradmin = (info) => async (dispatch, getState) => {
  console.log(info);
  try {
    console.log(info);
    const { data } = await axios.post(`/admin/login`, info);
    console.log(data);
    dispatch(adminLogin(data));
  } catch (error) {
    console.log(error);
    dispatch(isError(error.response.data.message));
  }
};


// Add Medicines


export const AddMedicine = (info)=>async(dispatch)=>{
  try {
    dispatch(uploadMedicineRequest())
    const {data} = await axios.post("/admin/add/medicine",info);
    console.log(data);
   dispatch(uploadMedicineSuccess())
  } catch (error) {
    console.log(error);
  }
}
// Add csv
export const AddMedicineCsv = (info)=>async(dispatch)=>{
  try {
    dispatch(uploadMedicineRequest())
    const {data} = await axios.post("/admin/add/medicine/csv",info);
    console.log(data);
   dispatch(uploadMedicineCSVSuccess(data))
  } catch (error) {
    console.log(error);
  }
}
// Get medicine
export const getAllMedicine = ()=>async(dispatch)=>{
  try {
    const {data} = await axios.post("/admin/get/medicine");
    dispatch(addMedicine(data));
 
  } catch (error) {
    console.log(error);
  }
}
// delete medicine 
export const deleteMedicine = (id)=>async(dispatch)=>{
  try {
    dispatch(deleteMedicineRequest())
    console.log(id);
    const {data} = await axios.get(`/admin/delete/medicine/${id}`);
    dispatch(deleteMedicineSuccess(data))
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}
