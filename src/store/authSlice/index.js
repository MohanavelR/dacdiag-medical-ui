import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  apiRegister,
  apiSendOtp,
  apiVerifyOtp,
  apiSetPassword,
  apiLogin
} from "../../services/auth/authServices";

const initialState = {
  isAuthenticated: false,
  isLoading: false,
  user: null,
};

/* ============================
   Register
============================ */
export const useRegister = createAsyncThunk(
  "/auth/register",
  async (formData, thunkAPI) => {
    try {
      return await apiRegister(formData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const useLogin = createAsyncThunk(
  "/auth/login",
  async (formData, thunkAPI) => {
    try {
      return await apiLogin(formData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

/* ============================
   Send OTP
============================ */
export const useSendOtp = createAsyncThunk(
  "/auth/send-otp",
  async (formData, thunkAPI) => {
    try {
      return await apiSendOtp(formData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

/* ============================
   Verify OTP
============================ */
export const useVerifyOtp = createAsyncThunk(
  "/auth/verify-otp",
  async (formData, thunkAPI) => {
    try {
      return await apiVerifyOtp(formData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

/* ============================
   Set Password
============================ */
export const useSetPassword = createAsyncThunk(
  "/auth/set-password",
  async (formData, thunkAPI) => {
    try {
      return await apiSetPassword(formData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

/* ============================
   Slice
============================ */
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    clearUser: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
  extraReducers: (builder) => {
    builder

      // Register
      .addCase(useRegister.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(useRegister.fulfilled, (state,action) => {
        const payload=action?.payload
        console.log(payload)
        if(payload?.status){
        
        localStorage.setItem(
  "user_id",
  JSON.stringify({
    id: payload?.data?.id,
    status:payload?.status,
    otp: payload?.data?.otp
  })
);
        }
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(useRegister.rejected, (state) => {
        state.isLoading = false;
      })

      // Send OTP
      .addCase(useSendOtp.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(useSendOtp.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(useSendOtp.rejected, (state) => {
        state.isLoading = false;
      })

      // Verify OTP
      .addCase(useVerifyOtp.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(useVerifyOtp.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(useVerifyOtp.rejected, (state) => {
        state.isLoading = false;
      })

      // Set Password
      .addCase(useSetPassword.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(useSetPassword.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(useSetPassword.rejected, (state) => {
        state.isLoading = false;
      })// Login
.addCase(useLogin.pending, (state) => {
  state.isLoading = true;
})
.addCase(useLogin.fulfilled, (state, action) => {
  state.isLoading = false;
  console.log(action.payload)

  if (action.payload?.status) {
    state.user = action.payload.user;
    state.isAuthenticated = true;

    // Save token
    localStorage.setItem("token", action.payload.token);
    localStorage.setItem(
      "token_expires_at",
      action.payload.token_expires_at
    );
  }
})
.addCase(useLogin.rejected, (state) => {
  state.isLoading = false;
  state.user = null;
  state.isAuthenticated = false;

  localStorage.removeItem("token");
  localStorage.removeItem("token_expires_at");
});
  },
});

export const { setUser, clearUser } = authSlice.actions;
export default authSlice.reducer;
