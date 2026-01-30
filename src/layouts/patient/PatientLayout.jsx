import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Drawer } from "antd";
import { useDispatch } from "react-redux";

import PatientSidebar from "./PatientSidebar";
import PatientHeader from "./PatientHeader";
import { useDoctorList,usePatientAppointments } from "../../store/patientSlice/index";

const PatientLayout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dispatch = useDispatch();

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  /* ============================
     Load Doctor List on Layout Mount
  ============================ */
  useEffect(() => {
    dispatch(useDoctorList());
    dispatch(usePatientAppointments());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Desktop Sidebar */}
      <PatientSidebar />

      {/* Mobile Sidebar Drawer */}
      <Drawer
        title={
          <img src="/dacdiag-logo.png" alt="DACDIAG" className="h-10 w-auto" />
        }
        placement="left"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        width={280}
        bodyStyle={{ padding: 0 }}
      >
        <div className="md:hidden">
          <PatientSidebar />
        </div>
      </Drawer>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <PatientHeader
          patientName="Mr. Siva"
          onMobileMenuToggle={handleMobileMenuToggle}
        />

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default PatientLayout;
