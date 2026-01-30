
import React, { useEffect,useState } from 'react';
import { useParams,useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { Card, Tag, Avatar, Space, Typography, Row, Col, Button, Divider, Alert, Spin, Empty,message } from 'antd';
import { 
  DownloadOutlined, 
  WarningOutlined, 
  PhoneOutlined, 
  MailOutlined, 
  CalendarOutlined,
  ClockCircleOutlined,
  UserOutlined
} from '@ant-design/icons';
import { useAppointmentDetails,useGetAgoraAccessToken } from '../../store/doctorSlice'; 
import VideoCall from "../DoctorVideoCall"

const { Title, Text, Paragraph } = Typography;

const NewRequestProfileContent = ({ requestData }) => {

     const { id } = useParams();
  const dispatch = useDispatch();
  const navigate=useNavigate();
  const [showVideo,setShowVideo]=useState(false)
  
  const {selectedAppointment, isLoading,videoLoading } = useSelector(
    (state) => state.doctor
  );
  const appointmentDetails=selectedAppointment
    useEffect(() => {
    if (id) {
      dispatch(useAppointmentDetails(id));
    }
  }, [dispatch, id]);
  
    if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Spin size="large" />
      </div>
    );
  }
  
  
  if (!selectedAppointment) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Empty description="Doctor not found" />
      </div>
    );
  }
  
  const handleStartVideoCall = async () => {
  const hide = message.loading("Starting video call...", 0);

  try {
    const res = await dispatch(
      useGetAgoraAccessToken(id)
    ).unwrap();

    hide();
    console.log("Agora token response:", res);

    if (res?.status) {
      message.success("Video call ready");

      // optional navigation / modal open
      setShowVideo(true);
      // OR
      // navigate("/video-call", { state: res });

    } else {
      message.error("Failed to get video call details");
    }
  } catch (error) {
    hide();
    message.error(
      error?.message || "Unable to start video call. Please try again."
    );
    console.error("Agora token error:", error);
  }
};

   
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

  // Helper function to get initials
  const getInitials = (name) => {
    if (!name) return '??';
    const names = name.trim().split(' ');
    if (names.length === 1) return names[0].substring(0, 2).toUpperCase();
    return (names[0][0] + names[names.length - 1][0]).toUpperCase();
  };

  // Mock data using your API structure
  const request =  appointmentDetails || {
    id: 3,
    ap_date: "2026-01-29",
    ap_status: "active",
    mobile: "7397543180",
    name: "Mohan",
    symptoms: "fever",
    time_slot: "03:00 PM",
    patient: {
      id: 14,
      name: "Karthick",
      email: "rmohanavel20051@gmail.com",
      phone: "7397543180",
      alter_phone: "Mohan",
      dob: "2000-03-15",
      gender: "male",
      status: "active",
      type: "doctor",
      blood_group: "O+",
      allergies: "Penicillin, Pollen",
      remarks: "Infectious diseases and acute febrile illnesses, Dengue, Malaria, Typhoid, Diabetes, Hypertension, Thyroid issues, Respiratory diseases, Tuberculosis, Asthma, Abdominal pain, Gastro-enteritis, Urinary tract infection, Covid infection.",
      specialization: "Cardiology, Dermatology, Pediatrics",
      duration: "3 Days"
    }
  };

  // Mock documents
  const documents = [
    { name: 'Aadhaar', type: 'PNG', url: '#' },
    { name: 'Pan', type: 'PDF', url: '#' },
    { name: 'Medical License Certificate', type: 'PNG', url: '#' },
    { name: 'Digital Signature', type: 'PNG', url: '#' }
  ];

  const handleAccept = () => {
    console.log('Accepted request:', request.id);
    // Add your API call here
  };

  const handleReject = () => {
    console.log('Rejected request:', request.id);
    // Add your API call here
  };
  
  function closefunction(){
   
  setShowVideo(false)
  }
  return (
     <div >
       <VideoCall onClose={closefunction}  open={showVideo} />
      <Title level={2} style={{ textAlign: 'center', marginBottom: '40px', fontWeight: 'bold' }}>
        New Request Profile
      </Title>

      <Row gutter={14} justify="center">
        {/* Left Column: Patient Profile & Reports */}
        <Col xs={24} lg={8}>
          <Card style={{ borderRadius: '12px', marginBottom: '24px' }}>
            {/* Patient Header */}
            <Space size="large" style={{ marginBottom: '16px' }}>
              <Avatar 
                shape="square" 
                size={80} 
                style={{ backgroundColor: '#22d3ee', fontSize: '24px', fontWeight: 'bold' }}
              >
                {getInitials(appointmentDetails.patient?.name || appointmentDetails.name)}
              </Avatar>
              <div>
                <Title level={4} style={{ margin: 0 }}>
                  {appointmentDetails.patient?.name || appointmentDetails.name}
                </Title>
                <Text type="secondary" style={{ display: 'block', fontSize: '12px' }}>
                  {calculateAge(appointmentDetails.dob)} years • {appointmentDetails.gender.charAt(0).toUpperCase() + appointmentDetails.gender.slice(1)}
                </Text>
                <Text type="secondary" style={{ display: 'block', fontSize: '12px' }}>
                  Blood Group: {appointmentDetails.b_group || 'N/A'}
                </Text>
                <Text type="secondary" style={{ display: 'block', fontSize: '12px' }}>
                  Patient ID: PT-{String(appointmentDetails.patient?.id || appointmentDetails.id).padStart(5, '0')}
                </Text>
              </div>
            </Space>

            {/* Allergies Alert */}
            {appointmentDetails.allergy && (
              <Alert
                message={<Text strong style={{ fontSize: '12px' }}>ALLERGIES</Text>}
                description={appointmentDetails.allergy}
                type="error"
                icon={<WarningOutlined />}
                showIcon
                style={{ marginBottom: '24px' }}
              />
            )}

            {/* Contact Information */}
            <Divider orientation="left" style={{ fontSize: '14px', fontWeight: 'bold' }}>
              Contact Information
            </Divider>
            <Space direction="vertical" style={{ width: '100%' }} size="middle">
              <div>
                <Text type="secondary" style={{ fontSize: '12px' }}>
                  <PhoneOutlined /> Phone:
                </Text>
                <Text style={{ display: 'block', fontSize: '14px', marginLeft: '20px' }}>
                  {appointmentDetails.mobile}
                </Text>
              </div>
              <div>
                <Text type="secondary" style={{ fontSize: '12px' }}>
                  <MailOutlined /> Email:
                </Text>
                <Text style={{ display: 'block', fontSize: '14px', marginLeft: '20px' }}>
                  {appointmentDetails.mail}
                </Text>
              </div>
              {appointmentDetails.patient?.alter_phone && (
                <div>
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    <PhoneOutlined /> Alternate Contact:
                  </Text>
                  <Text style={{ display: 'block', fontSize: '14px', marginLeft: '20px' }}>
                    {appointmentDetails.patient.alter_phone}
                  </Text>
                </div>
              )}
              {appointmentDetails.patient?.email && appointmentDetails.patient.email !== appointmentDetails.mail && (
                <div>
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    <MailOutlined /> Patient Email:
                  </Text>
                  <Text style={{ display: 'block', fontSize: '14px', marginLeft: '20px' }}>
                    {appointmentDetails.patient.email}
                  </Text>
                </div>
              )}
            </Space>

            {/* Patient Verification Status */}
            {appointmentDetails.patient?.otp_verified && (
              <div style={{ marginTop: '16px' }}>
                <Tag color={appointmentDetails.patient.otp_verified === 'yes' ? 'green' : 'orange'}>
                  {appointmentDetails.patient.otp_verified === 'yes' ? '✓ Verified' : 'Unverified'}
                </Tag>
              </div>
            )}

            {/* Documents/Reports Section */}
            <Divider orientation="left" style={{ fontSize: '14px', fontWeight: 'bold' }}>
              Medical Reports
            </Divider>
            {appointmentDetails.med_report ? (
              <Card
                size="small"
                style={{ 
                  backgroundColor: '#f9fafb',
                  cursor: 'pointer'
                }}
                hoverable
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Space>
                    <Tag color="blue" style={{ fontSize: '10px', fontWeight: 'bold' }}>
                      REPORT
                    </Tag>
                    <Text style={{ fontSize: '14px' }}>Medical Report</Text>
                  </Space>
                  <DownloadOutlined style={{ color: '#9ca3af', fontSize: '16px' }} />
                </div>
              </Card>
            ) : (
              <Text type="secondary" style={{ fontSize: '12px' }}>No medical reports uploaded</Text>
            )}

            {/* Action Buttons */}
           {appointmentDetails.status==='approved'?<Button 
                block 
               type="primary" 
                size="large" 
                style={{ 
                  borderRadius: '8px',
                  backgroundColor: '#1e3a8a'
                }}
                onClick={handleStartVideoCall}
              >
                Call
              </Button>: <Space style={{ width: '100%', marginTop: '32px' }} size="middle">
              <Button 
                block 
                size="large" 
                danger
                style={{ borderRadius: '8px' }}
                onClick={handleReject}
              >
                Reject
              </Button>
              <Button 
                block 
                type="primary" 
                size="large" 
                style={{ 
                  borderRadius: '8px',
                  backgroundColor: '#1e3a8a'
                }}
                onClick={handleAccept}
              >
                Accept
              </Button>
            </Space>}
          </Card>
        </Col>

        {/* Right Column: Appointment Details & Symptoms */}
        <Col xs={24} lg={12}>
          <Card style={{ borderRadius: '12px', height: '100%' }}>
            {/* Appointment Details */}
            <Card
              type="inner"
              title={
                <Space>
                  <CalendarOutlined />
                  <Text strong>Appointment Details</Text>
                </Space>
              }
              style={{ marginBottom: '24px', backgroundColor: '#eff6ff' }}
            >
              <Space direction="vertical" size="small" style={{ width: '100%' }}>
                <div>
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    <CalendarOutlined /> Appointment Date:
                  </Text>
                
                </div>
                <div>
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    <ClockCircleOutlined /> Time Slot:
                  </Text>
                  <Text style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginLeft: '20px' }}>
                    {appointmentDetails.time_slot}
                  </Text>
                </div>
                <div>
                  <Text type="secondary" style={{ fontSize: '12px' }}>Appointment ID:</Text>
                  <Text style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginLeft: '20px' }}>
                    AP-{String(appointmentDetails.id).padStart(5, '0')}
                  </Text>
                </div>
                <div>
                  <Text type="secondary" style={{ fontSize: '12px' }}>Status:</Text>
                  <div style={{ marginLeft: '20px', marginTop: '4px' }}>
                    <Tag color={appointmentDetails.status === 'active' ? 'green' : 'default'}>
                      {appointmentDetails.status.toUpperCase()}
                    </Tag>
                  </div>
                </div>
                {appointmentDetails.doc_id && (
                  <div>
                    <Text type="secondary" style={{ fontSize: '12px' }}>Doctor ID:</Text>
                    <Text style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginLeft: '20px' }}>
                      DOC-{String(appointmentDetails.doc_id).padStart(5, '0')}
                    </Text>
                  </div>
                )}
              </Space>
            </Card>

            {/* Symptoms */}
            <div style={{ marginBottom: '32px' }}>
              <Title level={4}>Symptoms</Title>
              <Card 
                size="small"
                style={{ 
                  backgroundColor: '#fffbeb',
                  borderColor: '#fde68a'
                }}
              >
                <Paragraph style={{ color: '#374151', margin: 0 }}>
                  {appointmentDetails.symptoms || 'No symptoms reported'}
                </Paragraph>
              </Card>
            </div>

            {/* Duration (if available) */}
            {appointmentDetails.duration && (
              <div style={{ marginBottom: '32px' }}>
                <Title level={4}>Duration</Title>
                <Text style={{ color: '#6b7280', fontSize: '18px', fontWeight: '500' }}>
                  {appointmentDetails.duration}
                </Text>
              </div>
            )}

            {/* Notes/Remarks (if available) */}
            {appointmentDetails.notes && (
              <div style={{ marginBottom: '32px' }}>
                <Title level={4}>Notes</Title>
                <Paragraph 
                  style={{ 
                    color: '#6b7280', 
                    lineHeight: '1.8',
                    textAlign: 'justify',
                    backgroundColor: '#f9fafb',
                    padding: '16px',
                    borderRadius: '8px'
                  }}
                >
                  {appointmentDetails.notes}
                </Paragraph>
              </div>
            )}

            {/* Patient Information */}
            <Divider orientation="left" style={{ fontSize: '14px', fontWeight: 'bold' }}>
              Patient Information
            </Divider>
            <Space direction="vertical" size="small" style={{ width: '100%' }}>
              <div>
                <Space>
                  <UserOutlined />
                  <Text type="secondary" style={{ fontSize: '12px' }}>Patient Name:</Text>
                  <Text strong>{appointmentDetails.patient?.name}</Text>
                </Space>
              </div>
              <div>
                <Space>
                  <Text type="secondary" style={{ fontSize: '12px' }}>Patient Type:</Text>
                  <Tag color={appointmentDetails.patient?.type === 'doctor' ? 'blue' : 'green'}>
                    {appointmentDetails.patient?.type?.toUpperCase()}
                  </Tag>
                </Space>
              </div>
              <div>
                <Space>
                  <Text type="secondary" style={{ fontSize: '12px' }}>Patient Status:</Text>
                  <Tag color={appointmentDetails.patient?.status === 'active' ? 'success' : 'default'}>
                    {appointmentDetails.patient?.status?.toUpperCase()}
                  </Tag>
                </Space>
              </div>
            </Space>

            {/* Created/Updated Info */}
            <Divider />
            <Space direction="vertical" size="small" style={{ width: '100%' }}>
              <Text type="secondary" style={{ fontSize: '11px' }}>
                Created: {new Date(appointmentDetails.created_at || Date.now()).toLocaleString()}
              </Text>
              <Text type="secondary" style={{ fontSize: '11px' }}>
                Last Updated: {new Date(appointmentDetails.updated_at || Date.now()).toLocaleString()}
              </Text>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default NewRequestProfileContent;
