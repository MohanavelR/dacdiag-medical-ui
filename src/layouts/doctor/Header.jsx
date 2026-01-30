import React from "react";
import { Dropdown, Button, Space } from "antd";
import {
  UserOutlined,
  DownOutlined,
  LogoutOutlined,
  MenuOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const Header = ({ doctorName = "Dr. Jeevi", onMobileMenuToggle }) => {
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
      onClick: () => navigate("/doctor/profile"),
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
    <header className="bg-white border-b border-b-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-40">
      {/* Mobile Menu Button */}
      <Button
        type="text"
        icon={<MenuOutlined />}
        onClick={onMobileMenuToggle}
        className="md:hidden"
        size="large"
      />

      {/* Navigation Links */}
      <nav className="hidden md:flex gap-8 text-gray-700 text-sm">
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

      {/* Doctor Profile Dropdown */}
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
            <span className="hidden sm:inline">{doctorName}</span>
            <DownOutlined />
          </Space>
        </Button>
      </Dropdown>
    </header>
  );
};

export default Header;
