import React, { useEffect,useState } from 'react';
import {
  Layout,
  Menu,
  Button,
  Input,
  Select,
  DatePicker,
  TimePicker,
  Upload,
  message,
  Form,
  Avatar, Spin, Empty ,Tag,Checkbox
} from 'antd';
import moment from "moment";
import { useDispatch, useSelector } from 'react-redux';
import { useDoctorProfile,useAddAppointment } from '../../store/patientSlice'; 
import { useParams,useNavigate } from 'react-router-dom';
import {
  AppstoreOutlined,
  CalendarOutlined,
  ExperimentOutlined,
  BankOutlined,
  MedicineBoxOutlined,
  ShoppingCartOutlined,
  HistoryOutlined,
  FacebookFilled,
  TwitterSquareFilled,
  InstagramFilled,
  LinkedinFilled,
  EnvironmentFilled,
  PhoneFilled,
  MailFilled,
    ShareAltOutlined,
  BookOutlined,
  TrophyOutlined,
  UserOutlined
} from '@ant-design/icons';


const { Option } = Select;

// Custom CSS for styling
const customStyles = `
  .ant-input, .ant-picker, .ant-select-selector {
    background-color: #f9fafb !important;
    border-color: #e5e7eb !important;
    border-radius: 6px !important;
  }
  .ant-picker { 
    width: 100%; 
    padding: 8px 12px; 
  }
  .ant-input { 
    padding: 8px 12px; 
  }
  .ant-select-single .ant-select-selector { 
    height: 42px !important; 
    display: flex; 
    align-items: center; 
  }
  
  .ant-form-item {
    margin-bottom: 0 !important;
  }
  .ant-form-item-label {
    padding-bottom: 6px !important;
  }
  .ant-form-item-explain-error {
    font-size: 12px;
    margin-top: 4px;
  }

  .time-slot-btn {
    transition: all 0.3s ease;
  }
  .time-slot-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }
`;

const AppointmentPage = () => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const  id  = sessionStorage.getItem("doctor_id")|| null;
  const dispatch = useDispatch();
  const navigate=useNavigate()
  const { selectedDoctor, isLoading } = useSelector(
    (state) => state.patient
  );
  
     const {
    name,
    email,
    phone,
    dob,
    gender,
    type,
    user_add: { address, city, state, pin } = {},
  } = selectedDoctor;
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Time slots for appointment selection
  const timeSlots = [
    "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "02:00 PM",
    "03:00 PM", "05:00 PM", "05:30 PM", "07:00 PM", "08:00 PM"
  ];

  

  const handleFileChange = (info) => {
    let newFileList = [...info.fileList];
    newFileList = newFileList.slice(-1);
    setFileList(newFileList);
  };

  const uploadProps = {
    beforeUpload: () => false,
    onChange: handleFileChange,
    fileList: fileList,
    maxCount: 1,
    showUploadList: false
  };

const handleSubmit = async (values) => {
  if (!agreedToTerms) {
    message.error("Please accept the terms and conditions");
    return;
  }

  if (!selectedSlot) {
    message.error("Please select a time slot");
    return;
  }

  try {
    console.log("Appointment form values:", values);

    // Prepare API payload
    const submissionData = {
      // Patient Info
      name: values.fullName,
      gender: values.gender,
      dob: values.dateOfBirth
        ? moment(values.dateOfBirth).format("YYYY-MM-DD")
        : null,
      b_group: values.bloodGroup,

      // Contact Info
      mobile: values.mobileNumber,
      mail: values.mailId,

      // Appointment Details
      ap_date: values.appointmentDate
        ? moment(values.appointmentDate).format("YYYY-MM-DD")
        : null,
      time_slot: selectedSlot,
      appointmentTime: selectedSlot,
      duration: values.duration,
      symptoms: values.symptoms,
      allergy: values.allergies,
      notes: values.notes || "",

      // Medical Report
      med_report: fileList.length > 0 ? fileList[0].name : null,

      // Doctor Info
      doc_id: id,
    };

    console.log("Appointment payload:", submissionData);

    // Dispatch API
    const res = await dispatch(useAddAppointment(submissionData)).unwrap();

    if (res?.status) {
      message.success(res?.message || "Appointment booked successfully!");
      
      // Optional: redirect after success
      // navigate("/patient/appointments");
      form.resetFields();

      // ✅ Reset extra local states
      setSelectedSlot(null);
      setFileList([]);
      setAgreedToTerms(false);

    } else {
      message.error(res?.message || "Failed to book appointment");
    }
  } catch (error) {
    console.error("Appointment error:", error);
    message.error(
      error?.message || "Something went wrong. Please try again."
    );
  }
};
  
   /* ============================
     Fetch Doctor Profile
  ============================ */
  useEffect(() => {
    if (id) {
      dispatch(useDoctorProfile(id));
    }
  }, [dispatch, id]);

  /* ============================
     Loading
  ============================ */
  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Spin size="large" />
      </div>
    );
  }

  /* ============================
     Empty
  ============================ */
  if (!selectedDoctor) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Empty description="Doctor not found" />
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-8 bg-white min-h-screen">
      <style>{customStyles}</style>

      {/* Page Title */}
      <h1 className="text-center text-3xl md:text-4xl font-bold text-gray-800 mb-8">
        Book an Appointment
      </h1>

      {/* Doctor Information Card */}
      <div className="w-full xl:w-1/3 flex flex-col gap-6">
          
          {/* Doctor Info Card */}
       <div className="p-6 md:p-10 bg-gray-50">
      {/* Doctor Card */}
      <div className="flex items-start gap-6 mb-8 bg-gray-50 p-4 rounded-xl border border-gray-100">
        <div className="w-24 h-24 bg-gray-200 rounded-lg overflow-hidden shrink-0">
          <img
            src="https://img.freepik.com/free-photo/portrait-smiling-handsome-male-doctor-man_171337-5055.jpg"
            alt={`Dr. ${name}`}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center h-24">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold text-gray-900">{`Dr. ${name}`}</h2>
            <span className="text-green-600 border border-green-600 text-[10px] px-2 py-0.5 rounded font-medium">
              {type || "Doctor"}
            </span>
          </div>
          <p className="text-gray-500 text-xs mt-1">{`DOB: ${dob}`}</p>
          <p className="text-gray-500 text-xs mt-0.5">{`Email: ${email}`}</p>
          <p className="text-gray-500 text-xs mt-0.5">{`Phone: ${phone}`}</p>
          {address && city && state && (
            <p className="text-gray-500 text-xs mt-0.5">{`Address: ${address}, ${city}, ${state}, ${pin || ""}`}</p>
          )}
          <p className="text-blue-900 font-bold text-sm mt-2">Consultation Fee: ₹1199</p>
        </div>
      </div>

      {/* Bio Section (optional) */}
    
    </div>

        </div>

      {/* Appointment Form */}
      <Form
        form={form}
        onFinish={handleSubmit}
        layout="vertical"
        requiredMark={false}
        className="bg-gray-50 p-6 md:p-8 rounded-xl shadow-sm"
      >
        {/* Personal & Contact Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          
          {/* Row 1 */}
          <Form.Item
            label={
              <span className="text-sm font-semibold text-gray-800">
                Full Name <span className="text-red-500">*</span>
              </span>
            }
            name="fullName"
            rules={[{ required: true, message: 'Please enter your full name' }]}
          >
            <Input 
              placeholder="Enter full name" 
              size="large"
            />
          </Form.Item>

          <Form.Item
            label={
              <span className="text-sm font-semibold text-gray-800">
                Gender <span className="text-red-500">*</span>
              </span>
            }
            name="gender"
            rules={[{ required: true, message: 'Please select gender' }]}
          >
            <Select placeholder="Select gender" size="large">
              <Option value="male">Male</Option>
              <Option value="female">Female</Option>
              <Option value="other">Other</Option>
            </Select>
          </Form.Item>

          <Form.Item
            label={
              <span className="text-sm font-semibold text-gray-800">
                Date of Birth <span className="text-red-500">*</span>
              </span>
            }
            name="dateOfBirth"
            rules={[{ required: true, message: 'Please select date of birth' }]}
          >
            <DatePicker 
              placeholder="dd/mm/yyyy" 
              size="large"
              format="DD/MM/YYYY"
              suffixIcon={<CalendarOutlined />}
              className="w-full"
            />
          </Form.Item>

          <Form.Item
            label={
              <span className="text-sm font-semibold text-gray-800">
                Blood Group
              </span>
            }
            name="bloodGroup"
          >
            <Input 
              placeholder="e.g., O+, A-, B+" 
              size="large"
            />
          </Form.Item>

          {/* Row 2 */}
          <Form.Item
            label={
              <span className="text-sm font-semibold text-gray-800">
                Mobile Number <span className="text-red-500">*</span>
              </span>
            }
            name="mobileNumber"
            rules={[
              { required: true, message: 'Please enter mobile number' },
              { pattern: /^[0-9]{10}$/, message: 'Please enter valid 10-digit number' }
            ]}
          >
            <Input 
              placeholder="Enter mobile number" 
              size="large"
              maxLength={10}
            />
          </Form.Item>

          <Form.Item
            label={
              <span className="text-sm font-semibold text-gray-800">
                Email Id <span className="text-red-500">*</span>
              </span>
            }
            name="mailId"
            rules={[
              { required: true, message: 'Please enter email' },
              { type: 'email', message: 'Please enter valid email' }
            ]}
          >
            <Input 
              placeholder="Enter email address" 
              size="large"
            />
          </Form.Item>

          <Form.Item
            label={
              <span className="text-sm font-semibold text-gray-800">
                Appointment Date <span className="text-red-500">*</span>
              </span>
            }
            name="appointmentDate"
            rules={[{ required: true, message: 'Please select appointment date' }]}
          >
            <DatePicker 
              placeholder="dd/mm/yyyy" 
              size="large"
              format="DD/MM/YYYY"
              suffixIcon={<CalendarOutlined />}
              className="w-full"
              disabledDate={(current) => current && current < new Date().setHours(0, 0, 0, 0)}
            />
          </Form.Item>

          <Form.Item
            label={
              <span className="text-sm font-semibold text-gray-800">
                Symptoms <span className="text-red-500">*</span>
              </span>
            }
            name="symptoms"
            rules={[{ required: true, message: 'Please describe symptoms' }]}
          >
            <Input 
              placeholder="Brief description" 
              size="large"
            />
          </Form.Item>

          {/* Row 3 */}
          <Form.Item
            label={
              <span className="text-sm font-semibold text-gray-800">
                Duration of Symptoms
              </span>
            }
            name="duration"
          >
            <Input 
              placeholder="e.g., 2 days, 1 week" 
              size="large"
            />
          </Form.Item>

          <Form.Item
            label={
              <span className="text-sm font-semibold text-gray-800">
                Known Allergies
              </span>
            }
            name="allergies"
          >
            <Input 
              placeholder="List any allergies" 
              size="large"
            />
          </Form.Item>

          <Form.Item
            label={
              <span className="text-sm font-semibold text-gray-800">
                Additional Notes
              </span>
            }
            name="notes"
          >
            <Input 
              placeholder="Any other information" 
              size="large"
            />
          </Form.Item>

          <Form.Item
            label={
              <span className="text-sm font-semibold text-gray-800">
                Medical Reports
              </span>
            }
          >
            <Upload {...uploadProps}>
              <div className="flex rounded-md overflow-hidden border border-gray-200 h-[42px] cursor-pointer hover:border-blue-400 transition-colors">
                <div className="bg-blue-900 text-white px-4 flex items-center text-sm font-medium hover:bg-blue-800 transition-colors">
                  Choose File
                </div>
                <div className="bg-white flex items-center px-3 text-gray-400 text-sm flex-1 truncate">
                  {fileList.length > 0 ? fileList[0].name : 'No File Chosen'}
                </div>
              </div>
            </Upload>
          </Form.Item>
        </div>

        {/* Time Slot Selection */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Select Time Slot (IST) <span className="text-red-500">*</span>
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {timeSlots.map((slot, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedSlot(slot)}
                className={`time-slot-btn py-3 px-4 rounded-lg border-2 text-sm font-medium transition-all ${
                  selectedSlot === slot
                    ? 'border-blue-900 bg-blue-900 text-white shadow-lg'
                    : 'border-blue-200 bg-white text-gray-700 hover:border-blue-400 hover:bg-blue-50'
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
          {!selectedSlot && (
            <p className="text-xs text-gray-500 mt-2">
              Please select a time slot for your appointment
            </p>
          )}
        </div>

        {/* Terms & Conditions */}
        <div className="mb-8 bg-indigo-50 p-5 rounded-lg border border-indigo-100">
          <div className="flex items-start gap-3">
            <Checkbox 
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              className="mt-1"
            />
            <div className="text-sm text-gray-700 leading-relaxed">
              <p>
                By using the Website, availing our services and/or by providing your information, 
                you give your express consent to the acceptance of the{' '}
                <span className="font-bold text-gray-900 cursor-pointer hover:text-blue-900">
                  Terms & Conditions
                </span>{' '}
                and the{' '}
                <span className="font-bold text-gray-900 cursor-pointer hover:text-blue-900">
                  Privacy Policy
                </span>{' '}
                of this website.
              </p>
              <p className="text-gray-500 mt-2 text-xs">
                You must provide consent to book your appointment.
              </p>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center">
          <Button 
            type="primary" 
            htmlType="submit"
            size="large"
            loading={isLoading}
            disabled={!agreedToTerms}
            className="bg-blue-900 hover:bg-blue-800 disabled:bg-gray-400 px-16 h-12 text-base font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
          >
            {isLoading ? 'Booking...' : 'Book Now'}
          </Button>
        </div>
      </Form>

      {/* Additional Information */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
        <p className="text-sm text-gray-700 text-center">
          <span className="font-semibold">Note:</span> Please arrive 10 minutes before your scheduled appointment time. 
          Bring any relevant medical records or previous prescriptions.
        </p>
      </div>
    </div>
  );
};

export default AppointmentPage;
