import API from "../../utils/api";
import axios from "axios";



// ------------------------
export const apiRegister = async (data) => {
  try {
    const response = await API.post("/register", data);
    return response.data;
  } catch (error) {
    return (
      error.response?.data || {
        success: false,
        message: error.message,
      }
    );
  }
};

// ------------------------
// Send OTP
// ------------------------
export const apiSendOtp = async (formData) => {
  try {
    const response = await API.post("/send-otp", formData);
    return response.data;
  } catch (error) {
    return (
      error.response?.data || {
        success: false,
        message: error.message,
      }
    );
  }
};

// ------------------------
// Verify OTP
// ------------------------
export const apiVerifyOtp = async (formData) => {
  try {
    
    const response = await API.post("/update_otp", formData);
    return response.data;
  } catch (error) {
    return (
      error.response?.data || {
        success: false,
        message: error.message,
      }
    );
  }
};

// ------------------------
// Set Password
// ------------------------
export const apiSetPassword = async (formData) => {
  try {
    const response = await API.post("/set_password", formData);
    return response.data;
  } catch (error) {
    return (
      error.response?.data || {
        success: false,
        message: error.message,
      }
    );
  }
};

export const apiLogin = async (data) => {
  try {
    const response = await API.post("/login", data);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        success: false,
        message: error.message,
      }
    );
  }
};
