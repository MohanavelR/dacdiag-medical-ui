import React, { useState } from 'react';
import { ConfigProvider, Button, Input, Modal, message } from 'antd';
import { SearchOutlined, EyeOutlined } from '@ant-design/icons';
import { useDispatch, useSelector } from "react-redux";
import { useMyAppointments } from "../../store/doctorSlice/index";
import { useNavigate } from 'react-router-dom';

const NewRequestListPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const { isScheduleLoading, scheduleAppointments } = useSelector((state) => state.doctor);
  console.log(scheduleAppointments);
  const navigate = useNavigate();
  const dispatch = useDispatch();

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
    if (!dateStr) return 'N/A';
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



  const handleRequest = async (data, status) => {
    const hide = message.loading("Updating appointment...", 0);

    try {
      const res = await dispatch(
        useMyAppointments({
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

  const handleAcceptRequest = async (request) => {
    await handleRequest(request, 'approved');
  };

  const handleRejectRequest = async (request) => {
    await handleRequest(request, 'rejected');
  };

  // Filter appointments based on search term
  const filteredAppointments = scheduleAppointments?.filter((req) =>
    req?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    req?.symptoms?.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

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
            Schedule List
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
              Total Requests: <span className="text-blue-900 font-bold">{filteredAppointments.length}</span>
            </span>
          </div>
        </div>

        {/* Cards Grid */}
        {filteredAppointments.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No requests found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAppointments.map((req, index) => (
              <div 
                key={req.id} 
                className="border border-gray-200 rounded-xl p-5 hover:shadow-xl transition-all duration-300 bg-white flex flex-col gap-4 hover:border-blue-200"
              >
                {/* Card Header */}
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-full ${avatarColors[index % avatarColors.length]} flex items-center justify-center text-white font-bold text-lg shrink-0 shadow-md`}>
                    {getInitials(req?.name)}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-base">{req?.name}</h3>
                    <p className="text-gray-500 text-xs mt-0.5">{formatDate(req.ap_date)}, {req.time_slot}</p>
                    <p className="text-gray-400 text-xs mt-0.5">
                      {calculateAge(req?.dob)} years • {req?.gender?.charAt(0).toUpperCase() + req?.gender?.slice(1)}
                    </p>
                  </div>
                </div>

                {/* Symptoms Box */}
                <div className="bg-gray-50 rounded-lg p-4 text-sm leading-relaxed flex-1">
                  <span className="text-gray-500 block mb-2 font-semibold text-xs">Symptoms:</span>
                  <p className="text-gray-600 text-xs md:text-sm line-clamp-4">
                    {req.symptoms || 'No symptoms provided'}
                  </p>
                </div>

                {/* Status Badge */}
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    req.status === 'approved' ? 'bg-green-100 text-green-700' :
                    req.status === 'rejected' ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {req.status?.charAt(0).toUpperCase() + req.status?.slice(1)}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <Button
                    onClick={() => handleViewDetails(req)}
                    className="flex-1 h-9 text-sm border-blue-900 text-blue-900 hover:bg-blue-50 font-medium"
                    icon={<EyeOutlined />}
                  >
                    View Details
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
              <div className={`w-10 h-10 rounded-full ${selectedRequest ? avatarColors[filteredAppointments.findIndex(r => r.id === selectedRequest.id) % avatarColors.length] : 'bg-gray-400'} flex items-center justify-center text-white font-bold text-sm`}>
                {selectedRequest && getInitials(selectedRequest.name)}
              </div>
              <div>
                <h3 className="font-bold text-lg">{selectedRequest?.name}</h3>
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
            selectedRequest?.status !== 'approved' && selectedRequest?.status !== 'rejected' && (
              <>
                <Button 
                  key="reject" 
                  danger 
                  onClick={() => {
                    handleRejectRequest(selectedRequest);
                    setIsModalVisible(false);
                  }}
                >
                  Reject
                </Button>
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
                </Button>
              </>
            )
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
                    <span className="text-gray-500">Name:</span>
                    <p className="font-medium text-gray-800">{selectedRequest.name}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Age:</span>
                    <p className="font-medium text-gray-800">{calculateAge(selectedRequest.dob)} years</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Gender:</span>
                    <p className="font-medium text-gray-800">
                      {selectedRequest.gender?.charAt(0).toUpperCase() + selectedRequest.gender?.slice(1)}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-500">Blood Group:</span>
                    <p className="font-medium text-gray-800">{selectedRequest.b_group || 'N/A'}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Contact:</span>
                    <p className="font-medium text-gray-800">{selectedRequest.mobile}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Email:</span>
                    <p className="font-medium text-gray-800 text-xs break-all">{selectedRequest.mail}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Allergies:</span>
                    <p className="font-medium text-gray-800">{selectedRequest.allergy || 'None'}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Date of Birth:</span>
                    <p className="font-medium text-gray-800">{formatDate(selectedRequest.dob)}</p>
                  </div>
                </div>
              </div>

              {/* Symptoms Details */}
              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-2">Reported Symptoms</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {selectedRequest.symptoms || 'No symptoms provided'}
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
                    <p className={`font-medium ${
                      selectedRequest.status === 'approved' ? 'text-green-700' :
                      selectedRequest.status === 'rejected' ? 'text-red-700' :
                      'text-yellow-700'
                    }`}>
                      {selectedRequest.status?.charAt(0).toUpperCase() + selectedRequest.status?.slice(1)}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-500">Duration:</span>
                    <p className="font-medium text-gray-800">{selectedRequest.duration || 'Not specified'}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Channel:</span>
                    <p className="font-medium text-gray-800 text-xs break-all">{selectedRequest.channel_name || 'N/A'}</p>
                  </div>
                </div>
              </div>

              {/* Notes Section (if available) */}
              {selectedRequest.notes && (
                <div className="bg-purple-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Notes</h4>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {selectedRequest.notes}
                  </p>
                </div>
              )}

              {/* Medical Report (if available) */}
              {selectedRequest.med_report && (
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Medical Report</h4>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {selectedRequest.med_report}
                  </p>
                </div>
              )}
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
