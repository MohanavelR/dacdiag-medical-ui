import React, { useState } from 'react';
import { Dropdown, Avatar, Space } from 'antd';
import { 
  EditOutlined, 
  LockOutlined, 
  LogoutOutlined, 
  RightOutlined,
  UserOutlined,
  DownOutlined
} from '@ant-design/icons';


const ProfileDropdown = () => {

  const [open, setOpen] = useState(false);

  // Define the menu structure
  const menuItems = [
    {
      key: 'edit',
      label: 'Edit Profile',
      icon: <EditOutlined />,
      path: '/profile/edit',
      hasArrow: true,
    },
    {
      key: 'password',
      label: 'Change Password',
      icon: <LockOutlined />,
      path: '/profile/change-password',
      hasArrow: true,
    },
    {
      key: 'logout',
      label: 'Logout',
      icon: <LogoutOutlined />,
      path: '/logout',
      hasArrow: false,
    },
  ];

  const handleMenuClick = (path) => {
    setOpen(false); // Close dropdown on click
    
  };

  // This is the custom content that appears inside the dropdown
  const menuContent = (
    <div className="bg-white rounded-2xl shadow-xl w-72 overflow-hidden border border-gray-100 mt-2">
      <ul className="flex flex-col m-0 p-0 list-none">
        {menuItems.map((item, index) => (
          <React.Fragment key={item.key}>
            <li 
              onClick={() => handleMenuClick(item.path)}
              className="group flex items-center justify-between px-6 py-4 cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <span className="text-xl text-gray-500 group-hover:text-blue-900 transition-colors">
                  {item.icon}
                </span>
                <span className="text-base font-medium text-gray-700 group-hover:text-blue-900 transition-colors">
                  {item.label}
                </span>
              </div>
              {item.hasArrow && (
                <RightOutlined className="text-gray-400 text-xs font-bold" />
              )}
            </li>
            
            {/* Dashed Separator Logic */}
            {index < menuItems.length - 1 && (
              <div className="mx-6 border-b-2 border-dashed border-gray-100" />
            )}
          </React.Fragment>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="p-20 flex justify-end bg-gray-50 h-screen">
      {/* TRIGGER: The Avatar/Button that users click 
      */}
      <Dropdown 
        open={open}
        onOpenChange={setOpen}
        dropdownRender={() => menuContent} // Render our custom "dashed line" menu
        trigger={['click']} // Ensures it opens on CLICK, not hover
        placement="bottomRight"
      >
        <div className="flex items-center gap-3 cursor-pointer p-2 hover:bg-gray-200 rounded-lg transition-colors">
            <Avatar size="large" src="https://i.pravatar.cc/150?img=12" icon={<UserOutlined />} />
            <div className="hidden md:block text-right">
                <div className="text-sm font-bold text-gray-800">Dr. John Smith</div>
                <div className="text-xs text-gray-500">Cardiologist</div>
            </div>
            <DownOutlined className="text-gray-400 text-xs" />
        </div>
      </Dropdown>
    </div>
  );
};

export default ProfileDropdown;


import React, { useState } from 'react';
import { Dropdown, Avatar, Space } from 'antd';
import { 
  EditOutlined, 
  LockOutlined, 
  LogoutOutlined, 
  RightOutlined,
  UserOutlined,
  DownOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const ProfileDropdown = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  // Define the menu structure
  const menuItems = [
    {
      key: 'edit',
      label: 'Edit Profile',
      icon: <EditOutlined />,
      path: '/profile/edit',
      hasArrow: true,
    },
    {
      key: 'password',
      label: 'Change Password',
      icon: <LockOutlined />,
      path: '/profile/change-password',
      hasArrow: true,
    },
    {
      key: 'logout',
      label: 'Logout',
      icon: <LogoutOutlined />,
      path: '/logout',
      hasArrow: false,
    },
  ];

  const handleMenuClick = (path) => {
    setOpen(false); // Close dropdown on click
    navigate(path);
  };

  // This is the custom content that appears inside the dropdown
  const menuContent = (
    <div className="bg-white rounded-2xl shadow-xl w-72 overflow-hidden border border-gray-100 mt-2">
      <ul className="flex flex-col m-0 p-0 list-none">
        {menuItems.map((item, index) => (
          <React.Fragment key={item.key}>
            <li 
              onClick={() => handleMenuClick(item.path)}
              className="group flex items-center justify-between px-6 py-4 cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <span className="text-xl text-gray-500 group-hover:text-blue-900 transition-colors">
                  {item.icon}
                </span>
                <span className="text-base font-medium text-gray-700 group-hover:text-blue-900 transition-colors">
                  {item.label}
                </span>
              </div>
              {item.hasArrow && (
                <RightOutlined className="text-gray-400 text-xs font-bold" />
              )}
            </li>
            
            {/* Dashed Separator Logic */}
            {index < menuItems.length - 1 && (
              <div className="mx-6 border-b-2 border-dashed border-gray-100" />
            )}
          </React.Fragment>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="p-20 flex justify-end bg-gray-50 h-screen">
      {/* TRIGGER: The Avatar/Button that users click 
      */}
      <Dropdown 
        open={open}
        onOpenChange={setOpen}
        dropdownRender={() => menuContent} // Render our custom "dashed line" menu
        trigger={['click']} // Ensures it opens on CLICK, not hover
        placement="bottomRight"
      >
        <div className="flex items-center gap-3 cursor-pointer p-2 hover:bg-gray-200 rounded-lg transition-colors">
            <Avatar size="large" src="https://i.pravatar.cc/150?img=12" icon={<UserOutlined />} />
            <div className="hidden md:block text-right">
                <div className="text-sm font-bold text-gray-800">Dr. John Smith</div>
                <div className="text-xs text-gray-500">Cardiologist</div>
            </div>
            <DownOutlined className="text-gray-400 text-xs" />
        </div>
      </Dropdown>
    </div>
  );
};

export default ProfileDropdown;
