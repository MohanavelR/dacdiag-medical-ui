import React from "react";
import { useNavigate } from "react-router-dom";
import { Form, Input, Select, Button, DatePicker,message  } from "antd";
import "./PatientSignUp.css";
import { useDispatch, useSelector } from "react-redux";
// import { usePatientRegister } from "../../../store/patient/patient";
// import { useDoctorRegister } from "../../../store/doctor/doctor";
import moment from "moment";
import AuthBase,{ DefaultAuthIcon } from "../../layouts/auth/AuthBase.jsx";
import { useRegister } from "../../store/authSlice/index.js";

const { Option } = Select;

export default function PatientSignup() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const formType = "patient";
  const { isLoading } = useSelector((state) => state.auth);
  const handleSubmit = async (values) => {
  const hide = message.loading("Submitting details...", 0);

  try {
    console.log("Form submitted:", values);

    // Format payload for API
    const formattedValues = {
      ...values,
      dob: values.dob
        ? moment(values.dob).format("YYYY-MM-DD")
        : undefined,
      alter_no: values.alter_no || "",
      type: formType, // doctor | patient | clinic
    };
    console.log("Formatted Values:", formattedValues);

    const res = await dispatch(useRegister(formattedValues)).unwrap();
    
    hide();

    if (res?.status) {
      message.success("Registration successful. OTP sent!");
      navigate("/auth/verify-otp", {
        state: { phoneNumber: values.phone },
      });
    } else {
      message.error(res?.message || "Registration failed");
    }
  } catch (error) {
    hide();
    message.error(
      error?.message || "Something went wrong. Please try again."
    );
    console.error("Register error:", error);
  }
};
  return (
    <AuthBase
      leftTitle="Welcome to DACDIAG"
      leftSubtitle="Join our healthcare network for better health management"
      leftGradient="from-indigo-400 via-purple-700 to-black"
      maxWidth="max-w-2xl"
      formtitle="Patient Sign Up"
      formsubtitle=" Enter your personal data to create your account."
    >
      {/* Patient Signup Form Card */}
      <div className="bg-white rounded-2xl shadow-lg p-10 md:p-14">
       
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          className="mt-8"
        >
          {/* Full Name & Gender */}
          <div className="grid md:grid-cols-2 gap-4">
            <Form.Item
              label={
                <span className="text-sm font-medium">
                  Full Name <span className="text-red-500">*</span>
                </span>
              }
              name="name"
              rules={[{ required: true, message: "Full name is required" }]}
            >
              <Input
                placeholder="eg. John"
                className="patient-input"
              />
            </Form.Item>

            <Form.Item
              label={
                <span className="text-sm font-medium">
                  Gender <span className="text-red-500">*</span>
                </span>
              }
              name="gender"
              rules={[{ required: true, message: "Gender is required" }]}
            >
              <Select
                placeholder="Select Gender"
                className="patient-select"
                suffixIcon={
                  <svg
                    className="w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                }
              >
                <Option value="male">Male</Option>
                <Option value="female">Female</Option>
                <Option value="others">Others</Option>
              </Select>
            </Form.Item>
          </div>

          {/* Date of Birth */}
          <Form.Item
            label={
              <span className="text-sm font-medium">
                Date of Birth <span className="text-red-500">*</span>
              </span>
            }
            name="dob"
            rules={[
              { required: true, message: "Date of birth is required" },
            ]}
          >
            <DatePicker
              className="patient-input w-full"
              placeholder="Select date"
              format="YYYY-MM-DD"
            />
          </Form.Item>

          {/* Phone */}
          <Form.Item
            label={
              <span className="text-sm font-medium">
                Phone Number <span className="text-red-500">*</span>
              </span>
            }
            name="phone"
            rules={[
              { required: true, message: "Phone number is required" },
              {
                pattern: /^[0-9]{10}$/,
                message: "Please enter a valid 10-digit phone number",
              },
            ]}
          >
            <Input
              type="tel"
              placeholder="eg. 9791818960"
              className="patient-input"
              maxLength={10}
            />
          </Form.Item>

          {/* Alternate Number */}
          <Form.Item
            label={
              <span className="text-sm font-medium">
                Alternate Number
              </span>
            }
            name="alter_no"
          >
            <Input
              type="tel"
              placeholder="Enter alternate number (optional)"
              className="patient-input"
              maxLength={10}
            />
          </Form.Item>

          {/* Email */}
          <Form.Item
            label={
              <span className="text-sm font-medium">
                Mail ID <span className="text-red-500">*</span>
              </span>
            }
            name="email"
            rules={[
              { required: true, message: "Email is required" },
              { type: "email", message: "Invalid email address" },
            ]}
          >
            <Input
              type="email"
              placeholder="eg. patient@gmail.com"
              className="patient-input"
            />
          </Form.Item>

          {/* Submit */}
          <Form.Item className="mb-0">
            <Button
              type="primary"
              htmlType="submit"
              className="patient-submit-button w-full"
              size="large"
              loading={isLoading}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Next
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
              </span>
            </Button>
          </Form.Item>
        </Form>

        <p className="text-sm text-center mt-6 text-gray-600">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/auth/login")}
            className="text-indigo-700 font-medium cursor-pointer hover:underline"
          >
            Log in
          </span>
        </p>
      </div>
    </AuthBase>
  );
}
