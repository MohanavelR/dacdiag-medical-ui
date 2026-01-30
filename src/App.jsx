import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PatientSignup from "./pages/auth/PatientSignUp";
import Login from "./pages/auth/Login";
import OTPVerification from "./pages/auth/OTPVerification";
import DoctorClinicSignUp from "./pages/auth/DoctorClinicSignUp";
import SetPassword from "./pages/auth/SetPassword";
import Index from "./pages/auth/Index";
import AuthLayout from "./layouts/auth/AuthLayout"

import DoctorLayout from "./layouts/doctor/DoctorLayout"
import DoctorDashboard from "./pages/doctor/DoctorDashboard";


import PatientDashboard from "./pages/patient/PatientDashboard";
import AddPatientAppointment from "./pages/patient/AddPatientAppointment";
import PatientLayout from "./layouts/patient/PatientLayout"
import PatientDoctorList from "./pages/patient/PatientDoctorList";
import PatientDoctorDetail from "./pages/patient/PatientDoctorDetail";
import NewRequestList from "./pages/doctor/NewRequestList";
import ScheduleList from "./pages/doctor/ScheduleList";
import NewRequestProfile from "./pages/doctor/NewRequestProfile";
import MyAppointmentedList from "./pages/patient/MyAppointmentedList";
import AppointmentDetail from "./pages/patient/AppointmentDetail";
import AppointmentsList from "./pages/patient/AppointmentsList";


import Test from "./Test"

const App = () => {
  return (
     <BrowserRouter>
    
      <Routes>
         <Route path=""  element={<Index/>}  />
         <Route path="/auth" element={<AuthLayout/>}>
       <Route path="register/doctor-clinic" element={<DoctorClinicSignUp/>}   />
         <Route path="register/patient"  element={<PatientSignup/>}  />
        <Route path="login"  element={<Login/>} />
         <Route path="verify-otp"  element={<OTPVerification/>}/>
         <Route path="set-password"  element={<SetPassword/>} />
         {/* <Route path="forgot-password"  /> */}
        {/* <Route path="reset-password"  /> */}
         </Route>
          <Route path="/doctor" element={<DoctorLayout/>}>
          <Route path="dashboard"  element={<DoctorDashboard/>}  />
           <Route path="new-requests"  element={<NewRequestList/>}  />
           <Route path="new-requests/:id"  element={<NewRequestProfile/>}  />
            <Route path="schedule"  element={<ScheduleList/>}  />
          </Route>
         
         <Route path="/patient" element={<PatientLayout/>}>
         <Route path="dashboard"  element={<PatientDashboard/>}  />
             <Route path="add-appointment"  element={<AddPatientAppointment/>}  />
             <Route path="doctor-list"  element={<PatientDoctorList/>}  />
             <Route path="doctor-list/:id"  element={<PatientDoctorDetail/>}  />
              <Route path="my_booked_appointments"  element={<MyAppointmentedList/>}  />
               <Route path="appointments/:id"  element={<AppointmentDetail/>}  />
                <Route path="appointments"  element={<AppointmentsList/>}  />
             
          </Route>
         {/* <Route path="/about" element={<About />} /> */}
      </Routes>
     </BrowserRouter>
    
  );
};

export default App;

