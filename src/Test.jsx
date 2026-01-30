import React from 'react';
import {
  Layout,
  Menu,
  Button,
  Input,
  Select,
  DatePicker,
  TimePicker,
  Upload
} from 'antd';
import {
  AppstoreOutlined,
  CalendarOutlined,
  ExperimentOutlined,
  BankOutlined,
  MedicineBoxOutlined,
  ShoppingCartOutlined,
  HistoryOutlined,
  FacebookFilled,
  TwitterSquareFilled,
  InstagramFilled,
  LinkedinFilled,
  EnvironmentFilled,
  PhoneFilled,
  MailFilled
} from '@ant-design/icons';

const { Header, Content, Sider } = Layout;
const { Option } = Select;

// --- Custom CSS for overrides (Put this in your CSS file) ---
const customStyles = `
  .ant-input, .ant-picker, .ant-select-selector {
    background-color: #f9fafb !important; /* bg-gray-50 */
    border-color: #e5e7eb !important; /* border-gray-200 */
    border-radius: 6px !important;
  }
  .ant-picker { width: 100%; padding: 8px 12px; }
  .ant-input { padding: 8px 12px; }
  .ant-select-single .ant-select-selector { height: 42px !important; display: flex; align-items: center; }
  
  /* Sidebar Menu Customization */
  .sidebar-menu .ant-menu-item {
    margin-bottom: 12px;
    font-weight: 500;
    color: #4b5563; /* text-gray-600 */
    padding-left: 24px !important;
  }
  .sidebar-menu .ant-menu-item-selected {
    background-color: #fff !important;
    color: #1e3a8a !important; /* text-blue-900 */
    border: 1px solid #1e3a8a;
    border-radius: 8px; /* Rounded corners */
    font-weight: 600;
  }
  /* Footer dark gradient background roughly */
  .footer-bg {
    background: linear-gradient(180deg, #000000 0%, #050510 100%);
  }
`;

// --- Navbar Component ---
const Navbar = () => (
  <div className="flex justify-between items-center px-6 md:px-12 py-4 bg-white shadow-sm sticky top-0 z-50">
    <div className="flex items-center gap-2">
      {/* Logo Simulation */}
      <div className="flex items-center gap-2">
         <div className="relative">
             <div className="text-3xl text-blue-900"><MedicineBoxOutlined /></div>
             <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></div>
         </div>
         <div className="flex flex-col leading-tight">
              <span className="text-xl font-extrabold text-red-600 tracking-wide">DAC<span className="text-blue-900">DIAG</span></span>
              <span className="text-[0.6rem] text-gray-500 uppercase font-semibold tracking-wider">Consult Smarter Care Faster</span>
         </div>
      </div>
    </div>
    
    <div className="hidden lg:flex gap-10 text-gray-700 font-medium text-sm">
      <a href="#" className="hover:text-blue-900 transition-colors">Home</a>
      <a href="#" className="hover:text-blue-900 transition-colors">About</a>
      <a href="#" className="hover:text-blue-900 transition-colors">Contact</a>
      <a href="#" className="hover:text-blue-900 transition-colors">Your Dashboard</a>
    </div>

    <Button type="primary" shape="round" className="bg-blue-900 hover:bg-blue-800 border-none px-8 h-10 font-medium">
      Register
    </Button>
  </div>
);

// --- Form Section ---
const AppointmentForm = () => {
  return (
    <div className="w-full max-w-5xl mx-auto p-4 md:p-6 bg-white">
      <h1 className="text-center text-3xl font-bold text-gray-800 mb-10">Appointment</h1>
      
      {/* Doctor Info Card */}
      <div className="flex items-start gap-6 mb-8 bg-gray-50 p-4 rounded-xl border border-gray-100">
        <div className="w-24 h-24 bg-gray-200 rounded-lg overflow-hidden shrink-0">
          <img src="https://img.freepik.com/free-photo/portrait-smiling-handsome-male-doctor-man_171337-5055.jpg" alt="Dr. John Smith" className="w-full h-full object-cover"/>
        </div>
        <div className="flex flex-col justify-center h-24">
           <div className="flex items-center gap-3">
              <h2 className="text-lg font-bold text-gray-900">Dr. John Smith</h2>
              <span className="text-green-600 border border-green-600 text-[10px] px-2 py-0.5 rounded font-medium">Cardiology</span>
           </div>
           <p className="text-gray-500 text-xs mt-1">MBBS, M.D. Cardiology</p>
           <p className="text-gray-500 text-xs mt-0.5">License Number : ML566659898</p>
           <p className="text-blue-900 font-bold text-sm mt-2">₹1199 <span className="text-gray-400 font-normal">per consultation</span></p>
        </div>
      </div>

 

      {/* REVISED GRID LAYOUT TO MATCH IMAGE EXACTLY (4 Columns) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          
          {/* Col 1 */}
          <div className="space-y-6">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-800">Service Type</label>
                <Select placeholder="Select option" className="w-full block" dropdownStyle={{ borderRadius: '8px' }} />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-800">Mobile Number</label>
                <Input className="w-full" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-800">Start Date</label>
                <DatePicker className="w-full" placeholder="dd/mm/yyyy" suffixIcon={<CalendarOutlined className="text-gray-500"/>} />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-800">Notes</label>
                <Input className="w-full" />
              </div>
          </div>

          {/* Col 2 */}
          <div className="space-y-6">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-800">Full Name</label>
                <Input className="w-full" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-800">Mail Id</label>
                <Input className="w-full" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-800">Start Time</label>
                <TimePicker className="w-full" placeholder="Select time slots" suffixIcon={<HistoryOutlined className="text-gray-500"/>} />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-800">Medical Report</label>
                <div className="flex rounded-md overflow-hidden border border-gray-200 h-[40px]">
                    <div className="bg-blue-900 text-white px-4 flex items-center text-xs font-medium cursor-pointer hover:bg-blue-800">Choose File</div>
                    <div className="bg-white flex items-center px-3 text-gray-400 text-xs w-full">No File Chosen</div>
                </div>
              </div>
          </div>

          {/* Col 3 */}
          <div className="space-y-6">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-800">Gender</label>
                <Select placeholder="Select option" className="w-full block" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-800">Service Duration</label>
                <Select placeholder="Select option" className="w-full block" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-800">End Date</label>
                <DatePicker className="w-full" placeholder="dd/mm/yyyy" suffixIcon={<CalendarOutlined className="text-gray-500"/>} />
              </div>
          </div>

          {/* Col 4 */}
          <div className="space-y-6">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-800">Date of Birth</label>
                <DatePicker className="w-full" placeholder="dd/mm/yyyy" suffixIcon={<CalendarOutlined className="text-gray-500"/>} />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-800">No of Days</label>
                <Input className="w-full" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-800">End Time</label>
                <TimePicker className="w-full" placeholder="Select time slots" suffixIcon={<HistoryOutlined className="text-gray-500"/>} />
              </div>
          </div>
      </div>

      <div className="flex justify-center mt-12 mb-6">
        <Button type="primary" className="bg-blue-900 hover:bg-blue-800 w-40 h-11 text-base rounded-md font-medium">
          Book Now
        </Button>
      </div>
    </div>
  );
};

// --- Footer Component ---
const FooterSection = () => (
  <div className="footer-bg text-white pt-16 pb-6 px-6 md:px-20 mt-12">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
      {/* Brand */}
      <div>
         <div className="flex items-center gap-2 mb-4">
             <div className="text-3xl text-blue-600"><MedicineBoxOutlined /></div>
             <div className="flex flex-col">
                  <span className="text-xl font-bold text-red-600 tracking-wide">DAC<span className="text-blue-600">DIAG</span></span>
                  <span className="text-[0.5rem] text-gray-400 uppercase tracking-wider">Consult Smarter Care Faster</span>
             </div>
         </div>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Your trusted digital healthcare partner, providing comprehensive medical services, consultations, and wellness solutions.
        </p>
        <div className="flex gap-4">
           <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 cursor-pointer transition"><FacebookFilled /></div>
           <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-400 cursor-pointer transition"><TwitterSquareFilled /></div>
           <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 cursor-pointer transition"><InstagramFilled /></div>
           <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-700 cursor-pointer transition"><LinkedinFilled /></div>
        </div>
      </div>

      {/* Links */}
      <div>
        <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
        <ul className="space-y-3 text-gray-400 text-sm">
          {['Our Services', 'Medical Store', 'Health Blog', 'Contact Us', 'About Us'].map(item => (
            <li key={item} className="hover:text-white cursor-pointer transition-colors">{item}</li>
          ))}
        </ul>
      </div>

      {/* Support */}
      <div>
        <h3 className="text-lg font-semibold mb-6">Support</h3>
        <ul className="space-y-3 text-gray-400 text-sm">
          {['FAQs', 'Help Desk', 'Terms & Conditions', 'Privacy Policy', 'Refund Policy'].map(item => (
             <li key={item} className="hover:text-white cursor-pointer transition-colors">{item}</li>
          ))}
        </ul>
      </div>

      {/* Contact */}
      <div>
        <h3 className="text-lg font-semibold mb-6">Contact Info</h3>
        <ul className="space-y-4 text-gray-400 text-sm">
          <li className="flex gap-3">
            <EnvironmentFilled className="text-blue-500 mt-1" />
            <span>123 Healthcare Plaza, <br/> Medical District, NY 10001</span>
          </li>
          <li className="flex items-center gap-3">
            <PhoneFilled className="text-blue-500" />
            <span>+1 (234) 567-8900</span>
          </li>
          <li className="flex items-center gap-3">
            <MailFilled className="text-blue-500" />
            <span>support@healthcare.com</span>
          </li>
        </ul>
        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4 mt-6">
           <p className="text-gray-400 text-xs">24/7 Customer Support</p>
           <p className="text-emerald-500 text-sm font-medium mt-1">We're here to help anytime</p>
        </div>
      </div>
    </div>

    <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
      <p>© 2025 Dacdiag. All rights reserved.</p>
      <div className="flex gap-6 mt-4 md:mt-0">
        <a href="#" className="hover:text-white">Privacy Policy</a>
        <a href="#" className="hover:text-white">Terms of Service</a>
        <a href="#" className="hover:text-white">Cookie Policy</a>
      </div>
    </div>
  </div>
);

// --- Main Layout ---
const DashboardLayout = () => {
  const sidebarItems = [
    { key: '1', icon: <AppstoreOutlined />, label: 'Dashboard' },
    { key: '2', icon: <CalendarOutlined />, label: 'Appointment' },
    { key: '3', icon: <ExperimentOutlined />, label: 'Lab Test' },
    { key: '4', icon: <BankOutlined />, label: 'Hospital' },
    { key: '5', icon: <MedicineBoxOutlined />, label: 'Home Nurse' }, // Active
    { key: '6', icon: <ShoppingCartOutlined />, label: 'My Cart' },
    { key: '7', icon: <HistoryOutlined />, label: 'My Orders' },
  ];

  return (
    <Layout className="min-h-screen bg-white">
      <style>{customStyles}</style>
      <Navbar />
      <Layout>
        <Sider 
          width={260} 
          className="bg-white hidden lg:block border-r border-gray-100"
          style={{ height: '100%', position: 'fixed', left: 0, top: 70, zIndex: 10 }}
        >
          <div className="py-6 px-4 h-full overflow-y-auto">
             <Menu
                mode="inline"
                defaultSelectedKeys={['5']}
                className="sidebar-menu border-none"
                items={sidebarItems}
             />
          </div>
        </Sider>
        
        <Layout className="lg:ml-[260px] bg-white">
          <Content className="bg-white min-h-screen">
            <AppointmentForm />
            <FooterSection />
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default DashboardLayout;
