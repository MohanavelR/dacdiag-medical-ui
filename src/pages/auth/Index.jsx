import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Input,
  Select,
  DatePicker,
  Card,
  Collapse,
  Form,
  Menu,
  Drawer,
} from "antd";
import {
  MenuOutlined,
  ArrowRightOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";

const { Option } = Select;
const { Panel } = Collapse;

export default function Index() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [form] = Form.useForm();

  const services = [
    "Consultations",
    "Order Medicine",
    "Lab Tests",
    "Medical Tourism",
    "Hospital & Clinic Setup",
    "Hair Care",
    "Skin Care",
    "Software Solutions",
  ];

  const doctors = [
    "Psychiatrist",
    "Ophthalmologist",
    "Anesthesiology",
    "Pediatrics",
  ];

  const faqs = [
    "What services does Trilao offer?",
    "How does the process work?",
    "Is my data secure?",
  ];

  const handleAppointmentSubmit = (values) => {
    console.log("Appointment values:", values);
    // Handle form submission
  };

  return (
    <div className="w-full font-sans text-gray-800">
      {/* ================= HEADER ================= */}
      <header className="w-full bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <img src="/dacdiag-logo.png" alt="DACDIAG" className="h-8" />
          </div>

          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#" className="hover:text-indigo-600 transition">
              Home
            </a>
            <a href="#" className="hover:text-indigo-600 transition">
              About
            </a>
            <a href="#" className="hover:text-indigo-600 transition">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <Button
              type="primary"
              onClick={() => navigate("/auth/login")}
              className="hidden md:block bg-black hover:bg-gray-800 border-none"
              size="large"
              shape="round"
            >
              Login
            </Button>

            <Button
              className="md:hidden"
              type="text"
              icon={<MenuOutlined />}
              onClick={() => setMobileMenuOpen(true)}
            />
          </div>
        </div>

        <Drawer
          title="Menu"
          placement="right"
          onClose={() => setMobileMenuOpen(false)}
          open={mobileMenuOpen}
        >
          <Menu mode="vertical" className="border-none">
            <Menu.Item key="home">Home</Menu.Item>
            <Menu.Item key="about">About</Menu.Item>
            <Menu.Item key="contact">Contact</Menu.Item>
            <Menu.Item key="register">
              <Button
                type="primary"
                onClick={() => navigate("/auth/login")}
                block
                shape="round"
              >
                Register
              </Button>
            </Menu.Item>
          </Menu>
        </Drawer>
      </header>

      {/* ================= HERO ================= */}
      <section
        className="relative h-[520px] bg-cover bg-center flex items-center"
        style={{ backgroundImage: "url('/hero.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative max-w-4xl mx-auto text-center px-6 text-white z-10">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Empowering Digital Healthcare — <br />
            Anytime. Anywhere.
          </h1>

          <p className="mt-4 text-sm md:text-base text-gray-200">
            Your one-stop medical companion for consultations, medicine
            ordering, lab testing, skin & hair care — powered by AI.
          </p>

          <Button
            type="primary"
            size="large"
            shape="round"
            className="mt-8 bg-indigo-600 hover:bg-indigo-700 border-none px-8"
          >
            Book Appointment
          </Button>
        </div>
      </section>

      {/* ================= INTRO SECTION ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <img
          src="/doctor-patient.jpg"
          alt="Doctor"
          className="rounded-2xl shadow-lg"
        />

        <div>
          <span className="text-xs bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full">
            Trusted Healthcare Excellence
          </span>

          <h2 className="text-3xl font-bold mt-4">
            Revitalize Your Health & Enrich Your Life Every Day
          </h2>

          <p className="mt-4 text-gray-600">
            Experience personalized healthcare for mental and physical wellness.
            Compassionate, holistic care tailored just for you.
          </p>

          <Button
            type="primary"
            size="large"
            shape="round"
            icon={<ArrowRightOutlined />}
            iconPosition="end"
            className="mt-6 bg-indigo-600 hover:bg-indigo-700 border-none"
          >
            Book Appointment
          </Button>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold">
            Unlock Your Inner Health with Our Services
          </h2>
          <p className="mt-3 text-gray-600 max-w-xl mx-auto">
            Comprehensive care designed to support your physical and mental
            well-being
          </p>

          <div className="mt-12 grid md:grid-cols-3 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                hoverable
                className="rounded-2xl overflow-hidden"
                cover={
                  <img
                    alt={service}
                    src={`/service-${index + 1}.jpg`}
                    className="h-40 object-cover"
                  />
                }
              >
                <Card.Meta
                  title={<h3 className="font-semibold">{service}</h3>}
                  description={
                    <Button
                      type="link"
                      className="text-indigo-600 p-0 h-auto font-medium"
                      icon={<ArrowRightOutlined />}
                      iconPosition="end"
                    >
                      View
                    </Button>
                  }
                />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EXPERTS ================= */}
      <section className="py-20 max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold">Our Experts in Modern Medicine</h2>
        <p className="mt-3 text-gray-600 max-w-xl mx-auto">
          Dedicated specialists delivering compassionate, expert healthcare.
        </p>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((role, index) => (
            <Card
              key={index}
              className="rounded-2xl overflow-hidden bg-gradient-to-b from-gray-200 to-gray-400"
              cover={
                <img
                  alt={role}
                  src={`/doctor-${index + 1}.jpg`}
                  className="rounded-t-xl"
                />
              }
            >
              <Card.Meta
                title={<h4 className="font-semibold text-white">Dr. Name</h4>}
                description={<p className="text-sm text-white">{role}</p>}
              />
            </Card>
          ))}
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">
              Frequently Asked Questions
            </h2>

            <Collapse
              accordion
              className="bg-white rounded-xl"
              expandIconPosition="end"
            >
              {faqs.map((q, i) => (
                <Panel header={q} key={i}>
                  <p className="text-gray-600">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Sed do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua.
                  </p>
                </Panel>
              ))}
            </Collapse>

            <Button
              type="primary"
              size="large"
              shape="round"
              icon={<ArrowRightOutlined />}
              iconPosition="end"
              className="mt-6 bg-indigo-600 hover:bg-indigo-700 border-none"
            >
              View All
            </Button>
          </div>

          <img src="/faq.jpg" alt="FAQ" className="rounded-2xl shadow-lg" />
        </div>
      </section>

      {/* ================= BOOK APPOINTMENT ================= */}
      <section className="py-20 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
        <div>
          <span className="text-xs bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full">
            Easy Booking
          </span>

          <h2 className="text-3xl font-bold mt-4">Book an Appointment Today</h2>

          <ul className="mt-6 space-y-3 text-gray-600">
            <li className="flex items-center gap-2">
              <CheckCircleOutlined className="text-green-600" />
              Quick and easy appointment scheduling
            </li>
            <li className="flex items-center gap-2">
              <CheckCircleOutlined className="text-green-600" />
              Confirmations within 24 hours
            </li>
            <li className="flex items-center gap-2">
              <CheckCircleOutlined className="text-green-600" />
              Online or in-person consultations
            </li>
          </ul>
        </div>

        <Card className="bg-gray-50 rounded-2xl shadow-lg">
          <Form
            form={form}
            layout="vertical"
            onFinish={handleAppointmentSubmit}
            className="space-y-4"
          >
            <Form.Item
              name="fullName"
              rules={[
                { required: true, message: "Please enter your full name" },
              ]}
            >
              <Input
                placeholder="Full Name"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>

            <Form.Item
              name="email"
              rules={[
                { required: true, message: "Please enter your email" },
                { type: "email", message: "Please enter a valid email" },
              ]}
            >
              <Input
                placeholder="Email Address"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>

            <Form.Item
              name="service"
              rules={[{ required: true, message: "Please select a service" }]}
            >
              <Select
                placeholder="Select Service"
                size="large"
                className="rounded-lg"
              >
                {services.map((service) => (
                  <Option key={service} value={service}>
                    {service}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              name="date"
              rules={[{ required: true, message: "Please select a date" }]}
            >
              <DatePicker
                placeholder="Select Date"
                size="large"
                className="w-full rounded-lg"
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                shape="round"
                block
                className="bg-indigo-600 hover:bg-indigo-700 border-none"
              >
                Submit Appointment Request
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-black text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg">DACDIAG</h3>
            <p className="text-sm mt-3">
              Your trusted digital healthcare partner.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold">Quick Links</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Dashboard
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold">Support</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold">Contact Info</h4>
            <p className="text-sm mt-3">support@dacdiag.com</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-8 pt-8 border-t border-gray-700 text-center text-sm">
          <p>© 2026 DACDIAG. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
