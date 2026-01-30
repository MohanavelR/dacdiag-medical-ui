import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  apiMyAppointments,
  apiAppointmentDetails,
  apiUpdateAppointmentStatus,
  apiScheduleAppointment,
  apiGetAgoraAccessToken // ✅ ADD
} from "../../services/doctor/doctorServices";


const initialState = {
  appointments: [],
  selectedAppointment: null,

  scheduleAppointments: [], // ✅ fixed spelling
  isLoading: false,
  isScheduleLoading: false,
  videoLoading: false,
  videoError: null,
};


/* =========================
   My Appointments
========================= */
export const useMyAppointments = createAsyncThunk(
  "doctor/myAppointments",
  async (_, thunkAPI) => {
    try {
      return await apiMyAppointments();
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

/* =========================
   Appointment Details
========================= */
export const useAppointmentDetails = createAsyncThunk(
  "doctor/appointmentDetails",
  async (appointment_id, thunkAPI) => {
    try {
      return await apiAppointmentDetails(appointment_id);
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

/* =========================
   Update Appointment Status
========================= */
export const useUpdateAppointmentStatus = createAsyncThunk(
  "doctor/updateAppointmentStatus",
  async (payload, thunkAPI) => {
    try {
      return await apiUpdateAppointmentStatus(payload);
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);
export const useScheduleAppointment = createAsyncThunk(
  "doctor/scheduleAppointment",
  async (payload, thunkAPI) => {
    try {
      return await apiScheduleAppointment(payload);
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const useGetAgoraAccessToken = createAsyncThunk(
  "doctor/getAgoraAccessToken",
  async (appointment_id, thunkAPI) => {
    try {
      return await apiGetAgoraAccessToken(appointment_id);
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);


const doctorSlice = createSlice({
  name: "patient",
  initialState,
  reducers: {
    clearSelectedAppointment: (state) => {
      state.selectedAppointment = null;
    },
  },
  extraReducers: (builder) => {
    builder

      /* My Appointments */
      .addCase(useMyAppointments.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(useMyAppointments.fulfilled, (state, action) => {
        state.isLoading = false;
        console.log(action.payload)
        state.appointments = action.payload?.appointments?.active || [];
      })
      .addCase(useMyAppointments.rejected, (state) => {
        state.isLoading = false;
      })

      /* Appointment Details */
      .addCase(useAppointmentDetails.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(useAppointmentDetails.fulfilled, (state, action) => {
        state.isLoading = false;
        console.log(action.payload)
        state.selectedAppointment = action.payload?.appointment_details
 || null;
      })
      .addCase(useAppointmentDetails.rejected, (state) => {
        state.isLoading = false;
      })

      /* Update Status */
      .addCase(useUpdateAppointmentStatus.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(useUpdateAppointmentStatus.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(useUpdateAppointmentStatus.rejected, (state) => {
        state.isLoading = false;
      }) /* =========================
         Schedule Appointment ✅ NEW
      ========================= */
      .addCase(useScheduleAppointment.pending, (state) => {
        state.isScheduleLoading = true;
      })
      .addCase(useScheduleAppointment.fulfilled, (state, action) => {
        state.isScheduleLoading = false;

        // Optional: push new appointment to list
        console.log("sjdasbc",action.payload)
        if (action.payload?.scheduled_appointments) {
          state.scheduleAppointments=action.payload.scheduled_appointments
        }
      })
      .addCase(useScheduleAppointment.rejected, (state) => {
        state.isScheduleLoading = false;
      })
       .addCase(useGetAgoraAccessToken.pending, (state) => {
      state.videoLoading = true;
      state.videoError = null;
    })

    // ✅ SUCCESS
    .addCase(useGetAgoraAccessToken.fulfilled, (state, action) => {
      state.videoLoading = false;

      state.agoraToken = action.payload?.token || null;
      state.channelName = action.payload?.channel_name || null;
      
      console.log(action.payload)
      // optional persistence
      if (action.payload?.token && action.payload?.channel_name) {
        sessionStorage.setItem("agoraToken", action.payload.token);
        sessionStorage.setItem("agoraChannelName", action.payload.channel_name);
        sessionStorage.setItem("uid", action.payload.uid);
      }
    })

    // ❌ ERROR
    .addCase(useGetAgoraAccessToken.rejected, (state, action) => {
      state.videoLoading = false;
      state.videoError =
        action.payload?.message || "Failed to get video access token";
    });
      
  },
});

export const { clearSelectedAppointment } = doctorSlice.actions;
export default doctorSlice.reducer;
