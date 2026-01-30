import React, { useState } from 'react';
import { ConfigProvider, Button, Input, Modal, message } from 'antd';
import { SearchOutlined, EyeOutlined } from '@ant-design/icons';
import { useDispatch, useSelector } from "react-redux";
import { useMyAppointments,useUpdateAppointmentStatus } from "../../store/doctorSlice/index";
import {useNavigate} from 'react-router-dom'




const NewRequestListPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
   const { isLoading,  appointments } = useSelector((state) => state.doctor);
    const navigate=useNavigate()
    const dispatch=useDispatch()

  // Helper function to calculate age from DOB
  const calculateAge = (dob) => {
    if (!dob) return 'N/A';
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  // Helper function to format date
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
  };

  // Helper function to get initials
  const getInitials = (name) => {
    if (!name) return '??';
    const names = name.trim().split(' ');
    if (names.length === 1) return names[0].substring(0, 2).toUpperCase();
    return (names[0][0] + names[names.length - 1][0]).toUpperCase();
  };



  // Avatar color variants
  const avatarColors = [
    'bg-cyan-400',
    'bg-purple-400',
    'bg-pink-400',
    'bg-green-400',
    'bg-orange-400',
    'bg-blue-400'
  ];

  const handleViewDetails = (req) => {
    navigate(`/doctor/new-requests/${req.id}`)
  };


 const handleRequest = async (status,data ) => {
  const hide = message.loading("Updating appointment...", 0);

  try {
    const res = await dispatch(
       useUpdateAppointmentStatus({
        appointment_id: data.id,
        status: status, // "approved" | "rejected"
      })
    ).unwrap();

    hide();

    if (res?.status) {
      message.success(res?.message || "Status updated successfully");
    } else {
      message.error(res?.message || "Update failed");
    }

    return res;
  } catch (error) {
    hide();
    message.error(
      error?.message || "Something went wrong while updating"
    );
    throw error;
  }
};


 
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1e3a8a',
          fontFamily: 'Inter, sans-serif',
        },
      }}
    >
      <div className="w-full max-w-7xl mx-auto p-4 md:p-8 bg-white min-h-screen">
        
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-2">
            New Request List
          </h1>
          <p className="text-center text-gray-500 text-sm">
            Review and manage incoming appointment requests
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <SearchOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            <Input
              placeholder="Search by patient name or symptoms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12 rounded-lg border-gray-200"
              size="large"
            />
          </div>
          <div className="flex gap-3 items-center">
            <span className="text-sm font-medium text-gray-600">
              Total Requests: <span className="text-blue-900 font-bold">{appointments.length}</span>
            </span>
          </div>
        </div>

        {/* Cards Grid */}
        {appointments .length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No requests found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appointments .map((req, index) => (
              <div 
                key={req.id} 
                className="border border-gray-200 rounded-xl p-5 hover:shadow-xl transition-all duration-300 bg-white flex flex-col gap-4 hover:border-blue-200"
              >
                {/* Card Header */}
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-full ${avatarColors[index % avatarColors.length]} flex items-center justify-center text-white font-bold text-lg shrink-0 shadow-md`}>
                    {getInitials(req.patient.name)}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-base">{req.patient.name}</h3>
                    <p className="text-gray-500 text-xs mt-0.5">{formatDate(req.ap_date)}, {req.time_slot}</p>
                    <p className="text-gray-400 text-xs mt-0.5">
                      {calculateAge(req.patient.dob)} years • {req.patient.gender.charAt(0).toUpperCase() + req.patient.gender.slice(1)}
                    </p>
                  </div>
                </div>

                {/* Symptoms Box */}
                <div className="bg-gray-50 rounded-lg p-4 text-sm leading-relaxed flex-1">
                  <span className="text-gray-500 block mb-2 font-semibold text-xs">Symptoms:</span>
                  <p className="text-gray-600 text-xs md:text-sm line-clamp-4">
                    {req.symptoms}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <Button
                    onClick={() => handleViewDetails(req)}
                    className="flex-1 h-9 text-sm border-blue-900 text-blue-900 hover:bg-blue-50 font-medium"
                    icon={<EyeOutlined />}
                  >
                    View
                  </Button>
                  <Button
                    onClick={() => handleRequest("approved",req)}
                    type="primary"
                    className="flex-1 h-9 text-sm bg-green-600 hover:bg-green-700 border-green-600 font-medium"
                  >
                    Accept
                  </Button>
                  <Button
                    onClick={() => handleRequest("rejected",req)}
                    danger
                    className="flex-1 h-9 text-sm font-medium"
                  >
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Details Modal */}
        <Modal
          title={
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full ${selectedRequest ? avatarColors[ appointments.findIndex(r => r.id === selectedRequest.id) % avatarColors.length] : 'bg-gray-400'} flex items-center justify-center text-white font-bold text-sm`}>
                {selectedRequest && getInitials(selectedRequest.patient.name)}
              </div>
              <div>
                <h3 className="font-bold text-lg">{selectedRequest?.patient.name}</h3>
                <p className="text-xs text-gray-500">
                  {selectedRequest && `${formatDate(selectedRequest.ap_date)}, ${selectedRequest.time_slot}`}
                </p>
              </div>
            </div>
          }
          open={isModalVisible}
          onCancel={() => setIsModalVisible(false)}
          footer={[
            <Button key="close" onClick={() => setIsModalVisible(false)}>
              Close
            </Button>,
            <Button 
              key="reject" 
              danger 
              onClick={() => {
                handleRejectRequest(selectedRequest);
                setIsModalVisible(false);
              }}
            >
              Reject
            </Button>,
            <Button
              key="accept"
              type="primary"
              className="bg-green-600 hover:bg-green-700"
              onClick={() => {
                handleAcceptRequest(selectedRequest);
                setIsModalVisible(false);
              }}
            >
              Accept Request
            </Button>,
          ]}
          width={600}
        >
          {selectedRequest && (
            <div className="space-y-4 pt-4">
              {/* Patient Information */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-3">Patient Information</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-500">Age:</span>
                    <p className="font-medium text-gray-800">{calculateAge(selectedRequest.patient.dob)} years</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Gender:</span>
                    <p className="font-medium text-gray-800">
                      {selectedRequest.patient.gender.charAt(0).toUpperCase() + selectedRequest.patient.gender.slice(1)}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-500">Contact:</span>
                    <p className="font-medium text-gray-800">{selectedRequest.patient.phone}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Email:</span>
                    <p className="font-medium text-gray-800 text-xs">{selectedRequest.patient.email}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Patient ID:</span>
                    <p className="font-medium text-gray-800">{selectedRequest.patient.id}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Status:</span>
                    <p className="font-medium text-gray-800">
                      {selectedRequest.patient.status.charAt(0).toUpperCase() + selectedRequest.patient.status.slice(1)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Symptoms Details */}
              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-2">Reported Symptoms</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {selectedRequest.symptoms}
                </p>
              </div>

              {/* Appointment Details */}
              <div className="bg-amber-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-3">Appointment Details</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-500">Date:</span>
                    <p className="font-medium text-gray-800">{formatDate(selectedRequest.ap_date)}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Time Slot:</span>
                    <p className="font-medium text-gray-800">{selectedRequest.time_slot}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Appointment ID:</span>
                    <p className="font-medium text-gray-800">{selectedRequest.id}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Status:</span>
                    <p className="font-medium text-gray-800">
                      {selectedRequest.ap_status.charAt(0).toUpperCase() + selectedRequest.ap_status.slice(1)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Modal>

        {/* Info Card */}
        <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
          <p className="text-sm text-gray-700 text-center">
            <span className="font-semibold">Note:</span> Please review each request carefully before accepting or rejecting. 
            Accepted requests will be added to your schedule.
          </p>
        </div>
      </div>
    </ConfigProvider>
  );
};

export default NewRequestListPage;
