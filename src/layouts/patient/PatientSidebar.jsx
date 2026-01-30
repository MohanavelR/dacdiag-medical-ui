import React from "react";
import { Menu } from "antd";
import {
  DashboardOutlined,
  CalendarOutlined,
  ExperimentOutlined,
  MedicineBoxOutlined,
  UserOutlined,
  ShoppingCartOutlined,
  InboxOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";

const PatientSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: "/patient/dashboard",
      icon: <DashboardOutlined />,
      label: "Dashboard",
    },
    {
      key: "/patient/doctor-list",
      icon: <CalendarOutlined />,
      label: "Appointment",
    },
    {
      key: "/patient/lab-test",
      icon: <ExperimentOutlined />,
      label: "Lab Test",
    },
    {
      key: "/patient/hospital",
      icon: <MedicineBoxOutlined />,
      label: "Hospital",
    },
    {
      key: "/patient/home-nurse",
      icon: <UserOutlined />,
      label: "Home Nurse",
    },
    {
      key: "/patient/cart",
      icon: <ShoppingCartOutlined />,
      label: "My Cart",
    },
    {
      key: "/patient/orders",
      icon: <InboxOutlined />,
      label: "My Orders",
    },
  ];

  const handleMenuClick = ({ key }) => {
    navigate(key);
  };

  return (
    <aside className="hidden md:flex w-64 bg-white border-r border-r-gray-300 flex-col h-screen sticky top-0">
      <div className="px-6 py-6 border-b border-gray-200">
        <img src="/dacdiag-logo.png" alt="DACDIAG" className="h-12 w-auto" />
      </div>

      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        onClick={handleMenuClick}
        items={menuItems}
        className="border-none flex-1"
        style={{
          fontSize: "14px",
        }}
      />
    </aside>
  );
};

export default PatientSidebar;
