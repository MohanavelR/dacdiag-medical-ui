import API from "../../utils/api";
import axios from "axios";

export const apiDoctorList = async () => {
  try {
    const response = await API.post("/doc_list");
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

export const apiDoctorProfile = async (doctorId) => {
  try {
    const formData = new FormData();
    formData.append("doctor_id", doctorId);

    const response = await API.post("/doc_profile", formData);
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

export const apiAddAppointment = async (data) => {
  try {
    const formData = new FormData();

    Object.keys(data).forEach((key) => {
      if (data[key] !== null && data[key] !== undefined) {
        formData.append(key, data[key]);
      }
    });

    const response = await API.post("/add_appointment", formData);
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
export const apiPatientAppointments = async () => {
  try {
    const res = await API.post("/patient_my_appointments");
    return res.data;
  } catch (error) {
    throw (
      error.response?.data || {
        status: false,
        message: error.message,
      }
    );
  }
};

