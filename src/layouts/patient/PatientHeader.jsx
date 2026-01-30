import React from "react";
import { Dropdown, Button, Space } from "antd";
import {
  UserOutlined,
  DownOutlined,
  LogoutOutlined,
  MenuOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const PatientHeader = ({ patientName = "Mr. Siva", onMobileMenuToggle }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const menuItems = [
    {
      key: "profile",
      icon: <UserOutlined />,
      label: "Profile",
      onClick: () => navigate("/patient/profile"),
    },
    {
      type: "divider",
    },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Logout",
      danger: true,
      onClick: handleLogout,
    },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Mobile Menu Button */}
        <Button
          type="text"
          icon={<MenuOutlined />}
          onClick={onMobileMenuToggle}
          className="md:hidden"
          size="large"
        />

        {/* Navigation Links */}
        <nav className="hidden md:flex gap-8 text-sm text-gray-700">
          <a href="#" className="hover:text-indigo-600 transition">
            Home
          </a>
          <a href="#" className="hover:text-indigo-600 transition">
            About
          </a>
          <a href="#" className="hover:text-indigo-600 transition">
            Contact
          </a>
          <a href="#" className="font-semibold text-indigo-600">
            Your Dashboard
          </a>
        </nav>

        {/* Patient Profile Dropdown */}
        <Dropdown
          menu={{ items: menuItems }}
          trigger={["click"]}
          placement="bottomRight"
        >
          <Button
            type="primary"
            className="bg-indigo-600 hover:bg-indigo-700 border-none"
            shape="round"
            size="large"
          >
            <Space>
              <UserOutlined />
              <span className="hidden sm:inline">{patientName}</span>
              <DownOutlined />
            </Space>
          </Button>
        </Dropdown>
      </div>
    </header>
  );
};

export default PatientHeader;
