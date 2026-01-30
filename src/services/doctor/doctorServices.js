import API from "../../utils/api";
import axios from "axios";


/* =========================
   My Appointments (LIST)
   POST /api/my_appointments
========================= */
export const apiMyAppointments = async () => {
  try {
    const res = await API.post("/my_appointments");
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

/* =========================
   Appointment Details
   POST /api/appointment_details
========================= */
export const apiAppointmentDetails = async (appointment_id) => {
  try {
    const res = await API.post("/appointment_details", {
      appointment_id,
    });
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

/* =========================
   Update Appointment Status
   POST /api/update_appointment_status
========================= */
export const apiUpdateAppointmentStatus = async ({
  appointment_id,
  status,
}) => {
  try {
    const res = await API.post("/update_appointment_status", {
      appointment_id,
      status,
    });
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

export const apiScheduleAppointment = async (data) => {
  try {
    const res = await API.post(
      "/schedule_appointment",
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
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
export const apiGetAgoraAccessToken = async (appointment_id) => {
  try {
    const formData = new FormData();
    formData.append("appointment_id", appointment_id);

    const res = await API.post("/access_token", formData);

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
