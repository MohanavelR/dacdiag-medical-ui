import React, { useState , useEffect} from "react";
import { Outlet } from "react-router-dom";
import { Drawer } from "antd";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { useDispatch } from "react-redux";
import { useMyAppointments,useScheduleAppointment } from "../../store/doctorSlice/index";

const DoctorLayout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  useEffect(() => {
    dispatch(useMyAppointments());
    dispatch(useScheduleAppointment())
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Mobile Sidebar Drawer */}
      <Drawer
        title={
          <img src="/dacdiag-logo.png" alt="DACDIAG" className="w-32" />
        }
        placement="left"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        width={280}
        bodyStyle={{ padding: 0 }}
      >
        <div className="md:hidden">
          <Sidebar />
        </div>
      </Drawer>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <Header
          doctorName="Dr. Jeevi"
          onMobileMenuToggle={handleMobileMenuToggle}
        />

        {/* Page Content (Outlet for nested routes) */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DoctorLayout;
