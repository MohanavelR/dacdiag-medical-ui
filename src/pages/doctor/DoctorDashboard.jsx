import React, { useState, useEffect } from "react";
import { Card, Button, Statistic, Row, Col, Avatar, Tag, Space, Spin } from "antd";
import {
  UserOutlined,
  TeamOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  VideoCameraOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import io from "socket.io-client";

const API_URL = "http://192.168.29.159:5000";

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const doctorName = "Dr. Jeevi";
  const [socket, setSocket] = useState(null);
  const [startingCall, setStartingCall] = useState(null);

  // Test patients data
  const patients = [
    {
      id: "pat123",
      name: "Arun Kumar",
      time: "Today, 2:30 PM",
      symptoms: "Fever, Headache, Body pain",
    },
    {
      id: "pat456",
      name: "Priya Sharma",
      time: "Today, 3:00 PM",
      symptoms: "Cold, Cough",
    },
    {
      id: "pat789",
      name: "Raj Patel",
      time: "Today, 4:00 PM",
      symptoms: "Stomach ache",
    },
  ];

  // Statistics data
  const stats = [
    {
      title: "Total Patient",
      value: 50,
      icon: <TeamOutlined />,
      color: "#6366f1",
      bgColor: "bg-indigo-600",
    },
    {
      title: "Today Appointment",
      value: 5,
      icon: <CalendarOutlined />,
      color: "#8b5cf6",
      bgColor: "bg-white",
    },
    {
      title: "Pending Appointment",
      value: 50,
      icon: <ClockCircleOutlined />,
      color: "#ec4899",
      bgColor: "bg-white",
    },
    {
      title: "Completed Appointment",
      value: 50,
      icon: <CheckCircleOutlined />,
      color: "#10b981",
      bgColor: "bg-white",
    },
  ];

  useEffect(() => {
    // Connect socket
    const socketInstance = io(API_URL, {
      transports: ["websocket"],
    });

    socketInstance.on("connect", () => {
      console.log("✅ Doctor socket connected:", socketInstance.id);
    });

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, []);

  const handleStartVideoCall = async (patientId, patientName) => {
    if (!socket) {
      alert("Socket not connected. Please refresh the page.");
      return;
    }

    try {
      setStartingCall(patientId);

      // Create video call
      const response = await axios.post(`${API_URL}/api/videocall/start`, {
        appointmentId: `apt-${Date.now()}`,
        doctorId: "doc-jeevi-123",
        patientId: patientId,
      });

      const { callId } = response.data;
      console.log("📞 Call created:", callId);

      // Notify patient via socket
      socket.emit("call-offer", {
        callId,
        from: "doc-jeevi-123",
        to: patientId,
        fromName: doctorName,
      });

      // Navigate to video call
      navigate(`/video-call/${callId}?role=doctor`);
    } catch (err) {
      console.error("❌ Failed to start call", err);
      alert("Failed to start video call. Please try again.");
    } finally {
      setStartingCall(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* ================= STATISTICS ================= */}
      <section className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6">
        <Row gutter={[16, 16]}>
          {stats.map((stat, index) => (
            <Col xs={24} sm={12} lg={6} key={index}>
              <Card
                className={`${
                  stat.bgColor === "bg-indigo-600"
                    ? "bg-indigo-600 text-white border-none"
                    : "bg-white"
                } rounded-2xl shadow-sm hover:shadow-md transition-shadow`}
                bodyStyle={{ padding: "24px" }}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p
                      className={`text-sm mb-2 ${
                        stat.bgColor === "bg-indigo-600"
                          ? "text-indigo-100"
                          : "text-gray-500"
                      }`}
                    >
                      {stat.title}
                    </p>
                    <Statistic
                      value={stat.value}
                      valueStyle={{
                        color:
                          stat.bgColor === "bg-indigo-600" ? "#fff" : "#1f2937",
                        fontSize: "32px",
                        fontWeight: "bold",
                      }}
                    />
                  </div>
                  <div
                    className={`${
                      stat.bgColor === "bg-indigo-600"
                        ? "bg-indigo-500"
                        : "bg-indigo-50"
                    } rounded-xl p-3`}
                    style={{
                      color:
                        stat.bgColor === "bg-indigo-600" ? "#fff" : stat.color,
                      fontSize: "24px",
                    }}
                  >
                    {stat.icon}
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </section>

      {/* ================= APPOINTMENTS ================= */}
      <section className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-1 h-6 bg-green-500 rounded-full"></div>
          <h2 className="text-xl font-semibold">Appointment Request</h2>
        </div>

        <Row gutter={[16, 16]}>
          {patients.map((patient) => (
            <Col xs={24} md={12} lg={8} key={patient.id}>
              <Card
                className="rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                bodyStyle={{ padding: "20px" }}
              >
                {/* Patient Info */}
                <div className="flex items-center gap-3 mb-4">
                  <Avatar
                    size={48}
                    className="bg-gradient-to-br from-sky-400 to-cyan-500"
                  >
                    <span className="font-semibold">
                      {patient.name.substring(0, 2).toUpperCase()}
                    </span>
                  </Avatar>
                  <div className="flex-1">
                    <h4 className="font-semibold text-base">{patient.name}</h4>
                    <p className="text-sm text-gray-500">{patient.time}</p>
                  </div>
                </div>

                {/* Symptoms */}
                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-1">
                    Symptoms:
                  </p>
                  <p className="text-sm text-gray-600">{patient.symptoms}</p>
                </div>

                {/* Video Call Button */}
                <Button
                  type="primary"
                  size="large"
                  icon={
                    startingCall === patient.id ? (
                      <Spin size="small" />
                    ) : (
                      <VideoCameraOutlined />
                    )
                  }
                  onClick={() =>
                    handleStartVideoCall(patient.id, patient.name)
                  }
                  disabled={startingCall === patient.id}
                  block
                  className="bg-indigo-600 hover:bg-indigo-700 border-none rounded-xl h-10"
                >
                  {startingCall === patient.id
                    ? "Starting Call..."
                    : "Start Video Call"}
                </Button>
              </Card>
            </Col>
          ))}
        </Row>
      </section>
    </div>
  );
};

export default DoctorDashboard;
