import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice/index";
import patientReducer from "./patientSlice/index"
import doctorReducer from "./doctorSlice/index"

const store = configureStore({
  reducer: {
    auth: authReducer,
    patient:patientReducer,
    doctor:doctorReducer
  },
  
  /*devTools: process.env.NODE_ENV !== "production",*/
});

export default store;
