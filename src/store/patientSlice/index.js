import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  apiDoctorList,
  apiDoctorProfile,
  apiAddAppointment,
  apiPatientAppointments
} from "../../services/patient/patientServices";

const initialState = {
  doctors: [],
  selectedDoctor: null,
  appointmentResult: null,
  isLoading: false,
  error: null,
  appointments:null,
  appointmentLoading:false,
  selectedAppoinent:null
};

/* ============================
   Doctor List
============================ */
export const useDoctorList = createAsyncThunk(
  "/patient/doctor-list",
  async (_, thunkAPI) => {
    try {
      return await apiDoctorList();
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const usePatientAppointments = createAsyncThunk(
  "/patient/appointment-list",
  async (_, thunkAPI) => {
    try {
      return await apiPatientAppointments();
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

/* ============================
   Single Doctor Profile
============================ */
export const useDoctorProfile = createAsyncThunk(
  "/patient/doctor-profile",
  async (doctorId, thunkAPI) => {
    try {
      return await apiDoctorProfile(doctorId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

/* ============================
   Add Appointment
============================ */
export const useAddAppointment = createAsyncThunk(
  "/patient/add-appointment",
  async (formData, thunkAPI) => {
    try {
      return await apiAddAppointment(formData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

/* ============================
   Slice
============================ */
const patientSlice = createSlice({
  name: "patient",
  initialState,
  reducers: {
    clearSelectedDoctor: (state) => {
      state.selectedDoctor = null;
    },
    clearAppointmentResult: (state) => {
      state.appointmentResult = null;
    },
  },
  extraReducers: (builder) => {
    builder

      /* ============================
         Doctor List
      ============================ */
      .addCase(useDoctorList.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(useDoctorList.fulfilled, (state, action) => {
        state.isLoading = false;
        console.log(action.payload)
        state.doctors = action.payload?.doctors || [];
      })
      .addCase(useDoctorList.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      /* ============================
         Doctor Profile
      ============================ */
      .addCase(useDoctorProfile.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(useDoctorProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        console.log(action.payload)
        state.selectedDoctor = action.payload?.doctor_profile|| null;
      })
      .addCase(useDoctorProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      /* ============================
         Add Appointment
      ============================ */
      .addCase(useAddAppointment.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(useAddAppointment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.appointmentResult = action.payload;
      })
      .addCase(useAddAppointment.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      }).addCase(usePatientAppointments.pending, (state) => {
        state.appointmentLoading = true;
      })
      .addCase(usePatientAppointments.fulfilled, (state, action) => {
        state.appointmentLoading = false;
        console.log(action.payload)
        if(action?.payload?.status){
        state.appointments = action.payload?.appointments ;
        }
        
      })
      .addCase(usePatientAppointments.rejected, (state, action) => {
        state.appointmentLoading = false;
        state.error = action.payload;
      });
      
  },
});

export const {
  clearSelectedDoctor,
  clearAppointmentResult,
} = patientSlice.actions;

export default patientSlice.reducer;
