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
         </Route>
         
         <Route path="/patient" element={<PatientLayout/>}>
         <Route path="dashboard"  element={<PatientDashboard/>}  />
         </Route>
        {/* <Route path="/about" element={<About />} /> */}
      </Routes>
    </BrowserRouter>
