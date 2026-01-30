import React from "react";
import { Menu } from "antd";
import {
  DashboardOutlined,
  UserAddOutlined,
  TeamOutlined,
  ShoppingOutlined,
  CalendarOutlined,
  ShoppingCartOutlined,
  InboxOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: "/doctor/dashboard",
      icon: <DashboardOutlined />,
      label: "Dashboard",
    },
    {
      key: "/doctor/new-requests",
      icon: <UserAddOutlined />,
      label: "New Request",
    },
    {
      key: "/doctor/patients",
      icon: <TeamOutlined />,
      label: "Patient",
    },
    {
      key: "/doctor/shop",
      icon: <ShoppingOutlined />,
      label: "Shop",
    },
    {
      key: "/doctor/schedule",
      icon: <CalendarOutlined />,
      label: "Schedule",
    },
    {
      key: "/doctor/cart",
      icon: <ShoppingCartOutlined />,
      label: "Cart",
    },
    {
      key: "/doctor/orders",
      icon: <InboxOutlined />,
      label: "My Orders",
    },
    {
      key: "/doctor/profile",
      icon: <UserOutlined />,
      label: "Profile",
    },
  ];

  const handleMenuClick = ({ key }) => {
    navigate(key);
  };

  return (
    <aside className="hidden md:flex w-64 bg-white border-r border-r-gray-300 flex-col h-screen sticky top-0">
      <div className="px-6 py-6">
        <img src="/dacdiag-logo.png" alt="DACDIAG" className="w-40" />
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

export default Sidebar;
