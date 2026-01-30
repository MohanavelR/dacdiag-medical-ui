import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Input, Radio, Select, Button, DatePicker,message } from "antd";
import "./DoctorClinicSignup.css";
import { useDispatch, useSelector } from "react-redux";

import moment from "moment";
import AuthBase,{ DefaultAuthIcon } from "../../layouts/auth/AuthBase";
import { useRegister } from "../../store/authSlice";

const { TextArea } = Input;
const { Option } = Select;

export default function DoctorClinicSignup() {
  const [form] = Form.useForm();
  const [formType, setFormType] = useState("doctor");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { isLoading } = useSelector((state) => state.auth);

  const handleSubmit = async (values) => {
  const hide = message.loading("Registering, please wait...", 0);

  try {
    console.log("Form submitted:", values);

    // Format payload for API
    const formattedValues = {
      ...values,
      dob: values.dob
        ? moment(values.dob).format("YYYY-MM-DD")
        : undefined,
      type: formType, // doctor | patient | clinic
    };

    const res = await dispatch(useRegister(formattedValues)).unwrap();
    hide();
    console.log(res)
    if (res?.status) {
      message.success(res?.message || "Registration successful. OTP sent!");
      navigate("/auth/verify-otp");
    } else {
      message.error(res?.message || "Registration failed");
    }
  } catch (error) {
    hide();
    message.error(
      error?.message || "Something went wrong. Please try again."
    );
    console.error("Registration error:", error);
  }
};
  const handleTypeChange = (e) => {
    setFormType(e.target.value);
    // Reset form when type changes
    form.resetFields();
    form.setFieldValue("type", e.target.value);
  };

  const indianStates = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
    "Andaman and Nicobar Islands",
    "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi",
    "Jammu and Kashmir",
    "Ladakh",
    "Lakshadweep",
    "Puducherry",
  ];

  return (
    <AuthBase
      leftIcon={<DefaultAuthIcon />}
      leftTitle="Welcome to DACDIAG"
      leftSubtitle="Join our healthcare network and provide exceptional medical services"
      leftGradient="from-purple-600 via-purple-700 to-purple-900"
      showAnimations={true}
      maxWidth="max-w-2xl"
      rightBg="bg-gradient-to-br from-gray-50 to-white"
      formtitle="Doctor/Clinic Sign Up"
      formsubtitle=" Add your personal details to help us create a secure and
            personalized experience."
    >
      {/* Form Section with Smooth Animations */}
    
        {/* Header with slide-in animation */}
    

        {/* Form */}
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{ type: "doctor" }}
        >
          {/* Type Selection */}
          <Form.Item
            label={
              <span className="text-sm font-semibold text-gray-700">
                Type <span className="text-red-500">*</span>
              </span>
            }
            name="type"
            rules={[{ required: true, message: "Please select a type" }]}
          >
            <Radio.Group onChange={handleTypeChange} value={formType}>
              <Radio
                value="doctor"
                className="custom-radio hover:scale-105 transition-transform"
              >
                <span className="font-medium">Doctor</span>
              </Radio>
              <Radio
                value="clinic"
                className="custom-radio hover:scale-105 transition-transform ml-6"
              >
                <span className="font-medium">Clinic</span>
              </Radio>
            </Radio.Group>
          </Form.Item>

          {/* Doctor-specific Fields */}
          {formType === "doctor" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      Full Name <span className="text-red-500">*</span>
                    </span>
                  }
                  name="name"
                  rules={[
                    { required: true, message: "Full name is required" },
                  ]}
                >
                  <Input
                    placeholder="Enter your full name"
                    className="custom-input"
                  />
                </Form.Item>

                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      Gender <span className="text-red-500">*</span>
                    </span>
                  }
                  name="gender"
                  rules={[{ required: true, message: "Gender is required" }]}
                >
                  <Select
                    placeholder="Select Gender"
                    className="custom-select"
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      Date of Birth <span className="text-red-500">*</span>
                    </span>
                  }
                  name="dob"
                  rules={[
                    {
                      required: true,
                      message: "Date of birth is required",
                    },
                  ]}
                >
                  <DatePicker
                    className="custom-input w-full"
                    placeholder="Select date"
                    format="YYYY-MM-DD"
                  />
                </Form.Item>

                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      Phone Number <span className="text-red-500">*</span>
                    </span>
                  }
                  name="phone"
                  rules={[
                    { required: true, message: "Phone number is required" },
                    { 
                      pattern: /^[0-9]{10}$/, 
                      message: "Please enter a valid 10-digit phone number" 
                    },
                  ]}
                >
                  <Input
                    type="tel"
                    placeholder="Enter phone number"
                    className="custom-input"
                    maxLength={10}
                  />
                </Form.Item>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      Alternate Number
                    </span>
                  }
                  name="alter_no"
                >
                  <Input
                    type="tel"
                    placeholder="Enter alternate number"
                    className="custom-input"
                    maxLength={10}
                  />
                </Form.Item>

                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      Mail ID <span className="text-red-500">*</span>
                    </span>
                  }
                  name="email"
                  rules={[
                    { required: true, message: "Email is required" },
                    { type: "email", message: "Invalid email" },
                  ]}
                >
                  <Input
                    type="email"
                    placeholder="Enter email address"
                    className="custom-input"
                  />
                </Form.Item>
              </div>

              <Form.Item
                label={
                  <span className="text-sm font-semibold text-gray-700">
                    Address <span className="text-red-500">*</span>
                  </span>
                }
                name="address"
                rules={[{ required: true, message: "Address is required" }]}
              >
                <TextArea
                  rows={3}
                  placeholder="Enter your address"
                  className="custom-textarea"
                />
              </Form.Item>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      City <span className="text-red-500">*</span>
                    </span>
                  }
                  name="city"
                  rules={[{ required: true, message: "City is required" }]}
                >
                  <Input
                    placeholder="Enter your city"
                    className="custom-input"
                  />
                </Form.Item>

                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      State <span className="text-red-500">*</span>
                    </span>
                  }
                  name="state"
                  rules={[{ required: true, message: "State is required" }]}
                >
                  <Select
                    placeholder="Select State / UT"
                    className="custom-select"
                    showSearch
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
                    {indianStates.map((state) => (
                      <Option key={state} value={state}>
                        {state}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      Pincode <span className="text-red-500">*</span>
                    </span>
                  }
                  name="pin"
                  rules={[
                    { required: true, message: "Pincode is required" },
                    { 
                      pattern: /^[0-9]{6}$/, 
                      message: "Please enter a valid 6-digit pincode" 
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter pincode"
                    maxLength={6}
                    className="custom-input"
                  />
                </Form.Item>
              </div>
            </div>
          )}

          {/* Clinic-specific Fields */}
          {formType === "clinic" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      Clinic Name <span className="text-red-500">*</span>
                    </span>
                  }
                  name="name"
                  rules={[
                    { required: true, message: "Clinic name is required" },
                  ]}
                >
                  <Input
                    placeholder="Enter clinic name"
                    className="custom-input"
                  />
                </Form.Item>

                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      Gender <span className="text-red-500">*</span>
                    </span>
                  }
                  name="gender"
                  rules={[{ required: true, message: "Gender is required" }]}
                >
                  <Select
                    placeholder="Select Gender"
                    className="custom-select"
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      Date of Birth <span className="text-red-500">*</span>
                    </span>
                  }
                  name="dob"
                  rules={[
                    {
                      required: true,
                      message: "Date of birth is required",
                    },
                  ]}
                >
                  <DatePicker
                    className="custom-input w-full"
                    placeholder="Select date"
                    format="YYYY-MM-DD"
                  />
                </Form.Item>

                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      Phone Number <span className="text-red-500">*</span>
                    </span>
                  }
                  name="phone"
                  rules={[
                    { required: true, message: "Phone number is required" },
                    { 
                      pattern: /^[0-9]{10}$/, 
                      message: "Please enter a valid 10-digit phone number" 
                    },
                  ]}
                >
                  <Input
                    type="tel"
                    placeholder="Enter phone number"
                    className="custom-input"
                    maxLength={10}
                  />
                </Form.Item>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      Alternate Number
                    </span>
                  }
                  name="alter_no"
                >
                  <Input
                    type="tel"
                    placeholder="Enter alternate number"
                    className="custom-input"
                    maxLength={10}
                  />
                </Form.Item>

                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      Mail ID <span className="text-red-500">*</span>
                    </span>
                  }
                  name="email"
                  rules={[
                    { required: true, message: "Email is required" },
                    { type: "email", message: "Invalid email" },
                  ]}
                >
                  <Input
                    type="email"
                    placeholder="Enter email address"
                    className="custom-input"
                  />
                </Form.Item>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      Category <span className="text-red-500">*</span>
                    </span>
                  }
                  name="category"
                  rules={[
                    { required: true, message: "Category is required" },
                  ]}
                >
                  <Input
                    placeholder="Enter clinic category"
                    className="custom-input"
                  />
                </Form.Item>

                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      Owner Name <span className="text-red-500">*</span>
                    </span>
                  }
                  name="owner_name"
                  rules={[
                    {
                      required: true,
                      message: "Owner name is required",
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter owner name"
                    className="custom-input"
                  />
                </Form.Item>
              </div>

              <Form.Item
                label={
                  <span className="text-sm font-semibold text-gray-700">
                    Address <span className="text-red-500">*</span>
                  </span>
                }
                name="address"
                rules={[{ required: true, message: "Address is required" }]}
              >
                <TextArea
                  rows={3}
                  placeholder="Enter your address"
                  className="custom-textarea"
                />
              </Form.Item>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      City <span className="text-red-500">*</span>
                    </span>
                  }
                  name="city"
                  rules={[{ required: true, message: "City is required" }]}
                >
                  <Input
                    placeholder="Enter your city"
                    className="custom-input"
                  />
                </Form.Item>

                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      State <span className="text-red-500">*</span>
                    </span>
                  }
                  name="state"
                  rules={[{ required: true, message: "State is required" }]}
                >
                  <Select
                    placeholder="Select State / UT"
                    className="custom-select"
                    showSearch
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
                    {indianStates.map((state) => (
                      <Option key={state} value={state}>
                        {state}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                  label={
                    <span className="text-sm font-semibold text-gray-700">
                      Pincode <span className="text-red-500">*</span>
                    </span>
                  }
                  name="pin"
                  rules={[
                    { required: true, message: "Pincode is required" },
                    { 
                      pattern: /^[0-9]{6}$/, 
                      message: "Please enter a valid 6-digit pincode" 
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter pincode"
                    maxLength={6}
                    className="custom-input"
                  />
                </Form.Item>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <Form.Item className="mb-0">
            <Button
              type="primary"
              htmlType="submit"
              className="custom-submit-button w-full"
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

          {/* Already have account */}
          <p className="text-center text-gray-600 text-sm animate-fade-in-up">
            Already have an account?{" "}
            <span 
              className="text-purple-600 font-semibold hover:text-purple-700 cursor-pointer hover:underline transition-all"
              onClick={() => navigate("/login")}
            >
              Log in
            </span>
          </p>
        </Form>
  
    </AuthBase>
  );
}
