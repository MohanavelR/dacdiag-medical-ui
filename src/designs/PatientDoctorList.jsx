import React from 'react';
import { Button, Input, Tag } from 'antd';
import { 
  SearchOutlined, 
  FilterOutlined, 
  LoadingOutlined
} from '@ant-design/icons';

// Mock Data for Doctors
const doctors = [
  { id: 1, name: "Dr. John Smith", languages: "Tamil, Hindi, English", date: "Mon, 20 Jan 2025", price: 1199, image: "https://randomuser.me/api/portraits/men/1.jpg" },
  { id: 2, name: "Dr. Priya Nair", languages: "Tamil, Hindi, English", date: "Wed, 22 Jan 2025", price: 1299, image: "https://randomuser.me/api/portraits/women/2.jpg" },
  { id: 3, name: "Dr. Anjali Patel", languages: "Tamil, Hindi, English", date: "Fri, 24 Jan 2025", price: 1499, image: "https://randomuser.me/api/portraits/women/3.jpg" },
  { id: 4, name: "Dr. Rohan Murthy", languages: "Tamil, Hindi, English", date: "Tue, 21 Jan 2025", price: 1599, image: "https://randomuser.me/api/portraits/men/4.jpg" },
  { id: 5, name: "Dr. Arvind Sharma", languages: "Tamil, Hindi, English", date: "Mon, 27 Jan 2025", price: 1699, image: "https://randomuser.me/api/portraits/men/5.jpg" },
  { id: 6, name: "Dr. Lakshmi Srinivasan", languages: "Tamil, Hindi, English", date: "Thu, 30 Jan 2025", price: 1999, image: "https://randomuser.me/api/portraits/women/6.jpg" },
  { id: 7, name: "Dr. Karthik Reddy", languages: "Tamil, Hindi, English", date: "Sat, 25 Jan 2025", price: 2199, image: "https://randomuser.me/api/portraits/men/7.jpg" },
  { id: 8, name: "Dr. Meera Menon", languages: "Tamil, Hindi, English", date: "Sun, 01 Feb 2025", price: 2299, image: "https://randomuser.me/api/portraits/women/8.jpg" },
  { id: 9, name: "Dr. Suresh Kumar", languages: "Tamil, Hindi, English", date: "Tue, 28 Jan 2025", price: 2399, image: "https://randomuser.me/api/portraits/men/9.jpg" },
];

const DoctorCard = ({ doctor }) => (
  <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex gap-4 items-center">
    <div className="w-24 h-24 flex-shrink-0">
      <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover rounded-lg bg-gray-200" />
    </div>
    <div className="flex flex-col gap-1">
      <h3 className="font-bold text-gray-800 text-lg">{doctor.name}</h3>
      <p className="text-xs text-gray-500">Speaks {doctor.languages}</p>
      <p className="text-xs text-gray-500">Available : {doctor.date}</p>
      <p className="font-bold text-blue-900 mt-1">₹{doctor.price} <span className="text-gray-400 font-normal text-xs">per consultation</span></p>
    </div>
  </div>
);

export default function PatientAppointmentList() {
  return (
    <div className="w-full p-6 md:p-10 bg-gray-50">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Book An Appointment</h1>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-bold text-gray-800">General Physician</h2>
          <Tag color="blue" className="rounded-full px-3 border-none bg-blue-100 text-blue-800">Total Doctors : 565</Tag>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <Input 
            placeholder="Search Doctors..." 
            prefix={<SearchOutlined className="text-gray-400" />} 
            className="rounded-lg md:w-64"
          />
          <Button icon={<FilterOutlined />}>Filter</Button>
          <Button type="primary" className="bg-blue-800">Change Category</Button>
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-10">
        {doctors.map(doctor => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>

      {/* Load More */}
         {/*  <div className="flex justify-center mb-12">
        <Button size="large" className="flex items-center gap-2 rounded-full px-8">
          Load More <LoadingOutlined />
        </Button>
      </div>*/}    </div>
  );
}
