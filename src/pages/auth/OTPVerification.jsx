import { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { Input, Button, Typography, message } from "antd";
// import { useVerifyDoctorOtp } from "../store/doctor/doctor";
import AuthBase,{ DefaultAuthIcon } from "../../layouts/auth/AuthBase.jsx";
import { useVerifyOtp } from "../../store/authSlice/index.js";

const { Title, Text } = Typography;

export default function OTPVerification() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const storedUser = JSON.parse(localStorage.getItem("user_id"));
  
  const {isLoading}=useSelector((state)=>state.auth)

  // Get phone number from state
  const { phoneNumber } = location.state || { phoneNumber: "" };
  
  const [otp, setOtp] = useState(["", "", "", ""]);
 
  const inputsRef = useRef([]);

  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value)) return; // only numbers allowed

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input
    if (value && index < inputsRef.current.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

const handleVerify = async () => {
  const enteredOtp = otp.join("");

  if (enteredOtp.length !== 4) {
    message.error("Please enter complete OTP");
    return;
  }

  // ✅ user must exist
  if (!storedUser) {
    message.error("Invalid user");
    return;
  }

  // ✅ OTP match check (frontend)
  if (enteredOtp !== String(storedUser.otp)) {
    message.error("OTP not matched");
    return;
  }

  const hide = message.loading("Verifying OTP...", 0);

  try {
    // ✅ API CALL
    const res = await dispatch(
      useVerifyOtp({
        user_id: String(storedUser.id),
        otp: enteredOtp,
      })
    ).unwrap();
    console.log(res)
    hide();

    if (!res?.success) {
      message.error(res?.message || "Invalid OTP");
      return;
    }

    // ✅ OTP verified → update status
    localStorage.setItem(
      "user_id",
      JSON.stringify({
        ...storedUser,
        status: true,
      })
    );

    message.success("OTP verified successfully!");
    navigate("/auth/set-password", {
      state: { phoneNumber: location.state?.phoneNumber },
    });

  } catch (error) {
    hide();
    message.error(error?.message || "OTP verification failed");
    console.error("OTP verify error:", error);
  }
};

  const handleResendOTP = () => {
    setOtp(["", "", "", ""]);
    inputsRef.current[0]?.focus();
    message.success("OTP resent successfully!");
  };

  return (
    <AuthBase
      leftTitle="Secure Access"
      leftSubtitle="Enter the verification code sent to your phone to continue"
      leftGradient="from-purple-600 via-purple-700 to-indigo-800"
    >
      {/* OTP Form Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <Title level={2} className="!mb-2">
            OTP to {phoneNumber || "your number"}
          </Title>
          <Text className="text-gray-600">Enter code</Text>
        </div>

        {/* Info message */}
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-8">
          <Text className="text-purple-800 text-sm">
            📱 <strong>Check your phone!</strong> Your activation code is on
            its way via SMS.
          </Text>
        </div>

        {/* OTP inputs */}
        <div className="flex justify-center gap-3 mb-6">
          {otp.map((value, index) => (
            <Input
              key={index}
              ref={(el) => {
                inputsRef.current[index] = el;
              }}
              type="text"
              maxLength={1}
              value={value}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="!w-16 !h-16 text-center text-xl font-semibold rounded-lg"
              style={{
                fontSize: "24px",
              }}
            />
          ))}
        </div>

        {/* Resend OTP */}
        <div className="text-center mb-6">
          <Text className="text-gray-600">Didn't receive the code? </Text>
          <Button
            type="link"
            onClick={handleResendOTP}
            className="!p-0 !h-auto font-semibold"
          >
            Resend OTP
          </Button>
        </div>

        {/* Verify Button */}
        <Button
          type="primary"
          size="large"
          block
          loading={isLoading}
          onClick={handleVerify}
          className="!h-12 !bg-purple-700 hover:!bg-purple-800 !text-base font-semibold rounded-lg"
        >
          Verify
        </Button>
      </div>
    </AuthBase>
  );
}
