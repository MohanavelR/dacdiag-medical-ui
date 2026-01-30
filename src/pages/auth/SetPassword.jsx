import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input, Button, Form, Typography, Alert, Modal, message } from "antd";
import { EyeInvisibleOutlined, EyeTwoTone } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
// import { useSetDoctorPassword } from "../store/doctor/doctor";
import AuthBase,{ DefaultAuthIcon } from "../../layouts/auth/AuthBase.jsx";
import { useSetPassword } from "../../store/authSlice/index.js";

const { Title, Text } = Typography;

export default function SetPassword() {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const storedUser = JSON.parse(localStorage.getItem("user_id"));
  const { isLoading } = useSelector((state) => state.auth);
  const [showSuccess, setShowSuccess] = useState(false);


  // 🔐 Password validation rules
  const passwordRules = [
    {
      required: true,
      message: "Please enter your password",
    },
    {
      min: 8,
      message: "Password must be at least 8 characters",
    },
    {
      pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      message: "Password must contain uppercase, lowercase, and number",
    },
  ];

  const confirmPasswordRules = [
    {
      required: true,
      message: "Please confirm your password",
    },
    ({ getFieldValue }) => ({
      validator(_, value) {
        if (!value || getFieldValue("password") === value) {
          return Promise.resolve();
        }
        return Promise.reject(new Error("Passwords do not match"));
      },
    }),
  ];

  const handleSubmit = async (values) => {
  const hide = message.loading("Setting password...", 0);

  try {
    const res = await dispatch(
      useSetPassword({
        user_id: String(storedUser?.id),
        password: values.password,
      })
    ).unwrap();

    hide();
       
    if (res?.status) {
      localStorage.setItem('token',res?.data?.token)
      message.success("Password set successfully!");
      setShowSuccess(true);
        navigate("");
      setTimeout(() => {
        const role = localStorage.getItem("role");

        if (!role) {
          navigate("/login");
          return;
        }

        const dashboardRoutes = {
          admin: "/admin/dashboard",
          doctor: "/doctor/dashboard",
          patient: "/patient/dashboard",
          clinic: "/clinic/dashboard",
          lab: "/lab/dashboard",
          nurse: "/nurse/dashboard",
          hospital: "/hospital/dashboard",
        };

        navigate(dashboardRoutes[role] || "/login");
      }, 2500);
    } else {
      message.error(res?.message || "Failed to set password");
    }
  } catch (error) {
    hide();
    message.error(
      error?.message || "Error setting password. Please try again."
    );
    console.error("Set password error:", error);
  }
};

  // Handle form validation failure
  const onFinishFailed = (errorInfo) => {
    console.log("Validation failed:", errorInfo);
  };

  return (
    <>
      <AuthBase
        leftTitle="Secure Your Account"
        leftSubtitle="Create a strong password to protect your account and data"
        leftGradient="from-purple-600 via-purple-700 to-black"
      >
        {/* Password Form Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <Title level={2} className="!mb-2">
            Set Password
          </Title>
          <Text className="text-gray-500 block mb-6">
            Password must be at least 8 characters with uppercase, lowercase,
            and number.
          </Text>

          {/* Password strength indicator info */}
          <Alert
            message="Strong Password Tips"
            description="Use a mix of letters, numbers, and symbols. Avoid common words or personal information."
            type="info"
            showIcon
            className="mb-6"
          />

          {/* 🔹 FORM START */}
          <Form
            form={form}
            name="setPassword"
            onFinish={handleSubmit}
            onFinishFailed={onFinishFailed}
            layout="vertical"
            autoComplete="off"
          >
            {/* Password */}
            <Form.Item
              label="Password"
              name="password"
              rules={passwordRules}
              hasFeedback
            >
              <Input.Password
                placeholder="Enter your password"
                size="large"
                iconRender={(visible) =>
                  visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                }
                className="rounded-lg"
              />
            </Form.Item>

            {/* Confirm Password */}
            <Form.Item
              label="Confirm Password"
              name="confirmPassword"
              dependencies={["password"]}
              rules={confirmPasswordRules}
              hasFeedback
            >
              <Input.Password
                placeholder="Confirm your password"
                size="large"
                iconRender={(visible) =>
                  visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                }
                className="rounded-lg"
              />
            </Form.Item>

            {/* Submit Button */}
            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={isLoading}
                block
                className="!h-12 !bg-purple-700 hover:!bg-purple-800 !text-base font-semibold rounded-lg"
              >
                {isLoading ? "Creating Password..." : "Create Password"}
              </Button>
            </Form.Item>
          </Form>
          {/* 🔹 FORM END */}

          {/* Additional info */}
          <div className="text-center mt-4">
            <Text className="text-gray-500 text-sm">
              By creating a password, you agree to our Terms & Privacy Policy
            </Text>
          </div>
        </div>
      </AuthBase>

      {/* ✅ SUCCESS MODAL */}
      <Modal
        open={showSuccess}
        footer={null}
        closable={false}
        centered
        width={400}
        className="success-modal"
      >
        <div className="text-center py-6">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <svg
                className="w-12 h-12 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>

          <Title level={3} className="!mb-2">
            Woohoo! 🎉
          </Title>
          <Text className="text-gray-600 block mb-4">
            Your account has been created successfully.
            <br />
            Redirecting to dashboard...
          </Text>

          {/* Loading animation */}
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-700"></div>
          </div>
        </div>
      </Modal>

      {/* Custom styles for animations */}
      <style>{`
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .success-modal .ant-modal-content {
          animation: scaleIn 0.3s ease-out;
        }

        .ant-input-password {
          border-radius: 0.5rem;
        }

        .ant-form-item-has-error .ant-input-password {
          border-color: #ff4d4f;
        }

        .ant-form-item-has-success .ant-input-password {
          border-color: #52c41a;
        }
      `}</style>
    </>
  );
}
