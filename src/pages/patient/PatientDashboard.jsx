import React from "react";
import { Card, Button, Row, Col } from "antd";
import {
  CalendarOutlined,
  CheckCircleOutlined,
  RightOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const PatientDashboard = () => {
  const navigate = useNavigate();

  const services = [
    {
      title: "My Booked Appointments",
      desc: "View all your current and past appointments",
      action: "View",
      route: "/patient/my_booked_appointments",
    },
    {
      title: "Past Appointment",
      desc: "Get tested at home by reliable technicians",
      action: "View",
      route: "/patient/past-appointments",
    },
    {
      title: "View Booked Lab Test",
      desc: "See all your current booked lab tests",
      action: "View",
      route: "/patient/lab-test",
    },
    {
      title: "View Past Lab Test",
      desc: "See your current booked lab tests",
      action: "View",
      route: "/patient/past-lab-tests",
    },
    {
      title: "My Prescriptions",
      desc: "View all your current and past prescriptions",
      action: "View",
      route: "/patient/prescriptions",
    },
    {
      title: "Order medicine",
      desc: "Upload test results or relevant documents",
      action: "Order Now",
      route: "/patient/order-medicine",
    },
    {
      title: "View Hospital Appointments",
      desc: "See all your current booked hospital appointments",
      action: "View",
      route: "/patient/hospital",
    },
    {
      title: "View Home Nurse Appointments",
      desc: "See all your current booked Home Nurse appointments",
      action: "View",
      route: "/patient/home-nurse",
    },
  ];

  return (
    <div className="space-y-8">
      {/* ===== HERO SECTION ===== */}
      <section className="max-w-7xl mx-auto px-6 mt-8">
        <div className="bg-gradient-to-r from-teal-500 to-blue-700 rounded-2xl p-10 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-3xl md:text-4xl font-bold max-w-2xl">
              India's Only AI based Personalised Smart Health Test Report
            </h1>

            <p className="mt-3 text-sm md:text-base max-w-xl opacity-90">
              For better understanding and effective health improvement
            </p>

            <div className="mt-6 flex flex-wrap gap-4 md:gap-6 text-sm">
              <span className="flex items-center gap-2">
                <CheckCircleOutlined className="text-lg" />
                Actionable Health Insights
              </span>
              <span className="flex items-center gap-2">
                <CheckCircleOutlined className="text-lg" />
                Historical Health Data
              </span>
              <span className="flex items-center gap-2">
                <CheckCircleOutlined className="text-lg" />
                Detailed Analytics
              </span>
            </div>

            <Button
              type="default"
              size="large"
              className="mt-6 bg-white text-indigo-700 hover:bg-gray-100 border-none font-semibold"
              icon={<FileTextOutlined />}
            >
              View Sample Report
            </Button>
          </div>

          {/* Report Mockup Image */}
          <img
            src="/report-mock.png"
            className="absolute right-8 bottom-0 w-60 hidden lg:block opacity-90"
            alt="Report"
          />
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section className="max-w-7xl mx-auto px-6 pb-8">
        <h2 className="text-xl font-semibold mb-6">Services</h2>

        <Row gutter={[16, 16]}>
          {services.map((service, index) => (
            <Col xs={24} sm={12} lg={8} key={index}>
              <Card
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow h-full"
                bodyStyle={{ padding: "24px" }}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="bg-indigo-100 text-indigo-700 p-3 rounded-lg flex-shrink-0">
                    <CalendarOutlined className="text-xl" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-base mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">{service.desc}</p>

                    <Button
                      type="link"
                      className="text-indigo-700 font-medium p-0 h-auto"
                      icon={<RightOutlined />}
                      iconPosition="end"
                      onClick={() => navigate(service.route)}
                    >
                      {service.action}
                    </Button>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </section>
    </div>
  );
};

export default PatientDashboard;
