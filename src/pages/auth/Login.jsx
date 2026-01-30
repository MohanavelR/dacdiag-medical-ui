import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Input, Button, message, Modal } from "antd";
import { EyeInvisibleOutlined, EyeTwoTone } from "@ant-design/icons";

import AuthBase from "../../layouts/auth/AuthBase.jsx";
import { useDispatch, useSelector } from "react-redux";
import { useLogin } from "../../store/authSlice/index.js";

const roles = [
  { path: "/auth/register/doctor-clinic", key: "doctor", label: "Doctor & Clinic", icon: "👨‍⚕️" },
  { path: "/auth/register/patient", key: "patient", label: "Patient", icon: "🧑‍🦽" },
  { path: "/auth/register/nurse", key: "nurse", label: "Nurse", icon: "👩‍⚕️" },
  { path: "/auth/register/hospital", key: "hospital", label: "Hospital", icon: "🏥" },
  { path: "/auth/register/lab", key: "lab", label: "Lab", icon: "🧪" },
  { path: "/auth/register/vendor", key: "vendor", label: "Vendor", icon: "🧪" },
];

const Login = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [showSignup, setShowSignup] = useState(false);
  const { isLoading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogin = async (values) => {
    const hide = message.loading("Logging in...", 0);
    try {
      const res = await dispatch(
        useLogin({
          phone: values.mobile,
          password: values.password,
        })
      ).unwrap();

      hide();
      console.log(res);

      if (res?.status) {
        message.success(res?.message);
        navigate("/patient/dashboard");
      } else {
        message.error(res?.message || "Login failed");
      }
    } catch (error) {
      hide();
      message.error(
        error?.message || "Invalid credentials. Please try again."
      );
    }
  };

  const handleRoleSelect = (role) => {
    localStorage.setItem("role", role.key);
    setShowSignup(false);
    navigate(role.path);
  };

  return (
    <>
      <div
        className={`transition-all duration-300 ${
          showSignup ? "blur-[2px] brightness-75" : ""
        }`}
      >
    <AuthBase
      leftTitle="Welcome Back"
      leftSubtitle="Access your medical dashboard and continue providing exceptional healthcare services"
      leftGradient="from-indigo-200/30 via-purple-500/50 to-blue-600/90"
      rightBg="bg-gradient-to-br from-blue-50 via-white to-indigo-50"
      showAnimations={true}
    >
      {/* Login Form Card */}
      <div className="w-full max-w-md relative">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-30 -z-10 animate-blob" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-100 rounded-full blur-3xl opacity-30 -z-10 animate-blob animation-delay-2000" />

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8">
          {/* Logo with Animation */}
          <div className="mb-6 flex justify-center">
            {/* <img src="/dacdiag-logo.png" alt="Dacdiag" className="h-12 hover:scale-105 transition-transform duration-300"/> */}
          </div>

          {/* Heading */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent text-center">
              Sign In Account
            </h2>
            <p className="text-sm text-gray-600 text-center mt-2">
              Enter your credentials to access your account
            </p>
          </div>

          {/* Form */}
          <Form
            form={form}
            layout="vertical"
            onFinish={handleLogin}
            className="space-y-2"
          >
            {/* Mobile Input */}
            <Form.Item
              label={
                <span className="text-sm font-semibold text-gray-700">
                  Mobile Number <span className="text-red-500">*</span>
                </span>
              }
              name="mobile"
              rules={[
                { required: true, message: "Mobile number is required" },
                {
                  pattern: /^[0-9]{10}$/,
                  message: "Please enter a valid 10-digit mobile number",
                },
              ]}
            >
              <Input
                prefix={
                  <svg
                    className="h-5 w-5 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                    />
                  </svg>
                }
                placeholder="eg. 9876543210"
                size="large"
                maxLength={10}
                className="rounded-xl"
              />
            </Form.Item>

            {/* Password Input */}
            <Form.Item
              label={
                <span className="text-sm font-semibold text-gray-700">
                  Password <span className="text-red-500">*</span>
                </span>
              }
              name="password"
              rules={[
                { required: true, message: "Password is required" },
                { min: 6, message: "Password must be at least 6 characters" },
              ]}
            >
              <Input.Password
                prefix={
                  <svg
                    className="h-5 w-5 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                }
                placeholder="Enter your password"
                size="large"
                iconRender={(visible) =>
                  visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                }
                className="rounded-xl"
              />
            </Form.Item>

            {/* Forgot Password */}
            <div className="flex justify-end -mt-2 mb-4">
              <Button
                type="link"
                className="!p-0 !h-auto text-indigo-600 hover:!text-indigo-700 font-medium"
              >
                Forgot Password?
              </Button>
            </div>

            {/* Submit Button */}
            <Form.Item className="mb-0">
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={isLoading}
                className="w-full !h-12 !bg-gradient-to-r !from-indigo-600 !to-purple-600 hover:!from-indigo-700 hover:!to-purple-700 !border-none !rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span className="flex items-center justify-center gap-2">
                  {isLoading ? (
                    "Signing in..."
                  ) : (
                    <>
                      Sign In
                      <svg
                        className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </>
                  )}
                </span>
              </Button>
            </Form.Item>
          </Form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              I don't have an account?{" "}
              <span
                onClick={() => setShowSignup(true)}
                className="font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer hover:underline transition-all"
              >
                Sign up
              </span>
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -20px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(20px, 20px) scale(1.05); }
        }

        .animate-blob {
          animation: blob 7s ease-in-out infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        /* Ant Design Input customization */
        .ant-input-affix-wrapper {
          border-radius: 0.75rem !important;
          border: 2px solid #e5e7eb !important;
          background-color: #f9fafb !important;
          transition: all 0.3s ease !important;
        }

        .ant-input-affix-wrapper:hover {
          border-color: #d1d5db !important;
        }

        .ant-input-affix-wrapper-focused {
          background-color: white !important;
          border-color: #6366f1 !important;
          box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1) !important;
        }

        .ant-input {
          background-color: transparent !important;
        }

        .ant-form-item {
          margin-bottom: 1rem !important;
        }

        .ant-form-item-label > label {
          height: auto !important;
        }
      `}</style>
    </AuthBase>
      </div>

      {/* Signup Popup Modal */}
      <Modal
        open={showSignup}
        onCancel={() => setShowSignup(false)}
        footer={null}
        width={800}
        centered
        closeIcon={
          <svg
            className="w-6 h-6 text-gray-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        }
      >
        <div className="py-4">
          <h2 className="text-3xl font-bold text-center mb-2 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Get Started with Us
          </h2>
          <p className="text-center text-gray-500 mb-8">
            Select your role to continue
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {roles.map((role) => (
              <button
                key={role.key}
                onClick={() => handleRoleSelect(role)}
                className="border-2 border-gray-200 rounded-xl p-6 flex flex-col items-center gap-3
                         hover:border-indigo-500 hover:shadow-lg hover:scale-105
                         transition-all duration-300"
              >
                <div className="text-4xl">{role.icon}</div>
                <span className="font-semibold text-gray-700 text-center">
                  {role.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </Modal>
    </>
  );
};

export default Login;
