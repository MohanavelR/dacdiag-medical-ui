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
  Avatar, Spin, Empty ,Tag
} from 'antd';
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
import { useDispatch, useSelector } from 'react-redux';
import { useDoctorProfile } from '../../store/patientSlice'; 
const { Header, Content, Sider } = Layout;
const { Option } = Select;

// --- Custom CSS for overrides (Put this in your CSS file) ---
const customStyles = `
  .ant-input, .ant-picker, .ant-select-selector {
    background-color: #f9fafb !important; /* bg-gray-50 */
    border-color: #e5e7eb !important; /* border-gray-200 */
    border-radius: 6px !important;
  }
  .ant-picker { width: 100%; padding: 8px 12px; }
  .ant-input { padding: 8px 12px; }
  .ant-select-single .ant-select-selector { height: 42px !important; display: flex; align-items: center; }
  
  /* Form Item customization to maintain spacing */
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
  
  /* Sidebar Menu Customization */
  .sidebar-menu .ant-menu-item {
    margin-bottom: 12px;
    font-weight: 500;
    color: #4b5563; /* text-gray-600 */
    padding-left: 24px !important;
  }
  .sidebar-menu .ant-menu-item-selected {
    background-color: #fff !important;
    color: #1e3a8a !important; /* text-blue-900 */
    border: 1px solid #1e3a8a;
    border-radius: 8px; /* Rounded corners */
    font-weight: 600;
  }
  /* Footer dark gradient background roughly */
  .footer-bg {
    background: linear-gradient(180deg, #000000 0%, #050510 100%);
  }
`;

const AddPatientAppointment = () => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  
  const id=sessionStorage.getItem("doctor_id")

  const handleFileChange = (info) => {
    let newFileList = [...info.fileList];
    newFileList = newFileList.slice(-1);
    setFileList(newFileList);
  };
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
  const dispatch = useDispatch();
  useEffect(() => {
    if (id) {
      dispatch(useDoctorProfile(id));
    }
  }, [dispatch, id]);
  const handleSubmit = (values) => {
    // Prepare data for logging
    const submissionData = {
      serviceType: values.serviceType,
      name: values.fullName,
      gender: values.gender,
      dateOfBirth: values.dateOfBirth?.format('DD/MM/YYYY'),
      mobileNumber: values.mobileNumber,
      mailId: values.mailId,
      serviceDuration: values.serviceDuration,
      noOfDays: values.noOfDays,
      startDate: values.startDate?.format('DD/MM/YYYY'),
      startTime: values.startTime?.format('HH:mm'),
      endDate: values.endDate?.format('DD/MM/YYYY'),
      endTime: values.endTime?.format('HH:mm'),
      notes: values.notes || '',
      medicalReport: fileList.length > 0 ? fileList[0].name : 'No file'
    };

    console.log('Appointment Form Data:', submissionData);
    message.success('Appointment booked successfully!');

    // Reset form
    form.resetFields();
    setFileList([]);
  };

  const uploadProps = {
    beforeUpload: () => false,
    onChange: handleFileChange,
    fileList: fileList,
    maxCount: 1,
    showUploadList: false
  };
  
  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Spin size="large" />
      </div>
    );
  }
if (!selectedDoctor) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Empty description="Doctor not found" />
      </div>
    );
  }
  return (
    <div className="w-full max-w-5xl mx-auto p-4 md:p-6 bg-white">
      <style>{customStyles}</style>
      <h1 className="text-center text-3xl font-bold text-gray-800 mb-10">Appointment</h1>
      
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


      {/* REVISED GRID LAYOUT TO MATCH IMAGE EXACTLY (4 Columns) */}
      <Form
        form={form}
        onFinish={handleSubmit}
        layout="vertical"
        requiredMark={false}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          
          {/* Col 1 */}
          <div className="space-y-6">
              <Form.Item
                label={
                  <span className="text-sm font-semibold text-gray-800">
                    Service Type <span className="text-red-500">*</span>
                  </span>
                }
                name="serviceType"
                rules={[{ required: true, message: 'Please select Service Type' }]}
              >
                <Select 
                  placeholder="Select option" 
                  className="w-full block" 
                  dropdownStyle={{ borderRadius: '8px' }}
                >
                  <Option value="home_nursing">Home Nursing Care</Option>
                  <Option value="physiotherapy">Physiotherapy Services</Option>
                  <Option value="elderly_care">Elderly Care Services</Option>
                </Select>
              </Form.Item>

              <Form.Item
                label={
                  <span className="text-sm font-semibold text-gray-800">
                    Mobile Number <span className="text-red-500">*</span>
                  </span>
                }
                name="mobileNumber"
                rules={[
                  { required: true, message: 'Please enter Mobile Number' },
                  { pattern: /^[0-9]{10}$/, message: 'Please enter a valid 10-digit mobile number' }
                ]}
              >
                <Input 
                  className="w-full" 
                  placeholder="Enter mobile number"
                />
              </Form.Item>

              <Form.Item
                label={
                  <span className="text-sm font-semibold text-gray-800">
                    Start Date <span className="text-red-500">*</span>
                  </span>
                }
                name="startDate"
                rules={[{ required: true, message: 'Please select Start Date' }]}
              >
                <DatePicker 
                  className="w-full" 
                  placeholder="dd/mm/yyyy" 
                  suffixIcon={<CalendarOutlined className="text-gray-500"/>}
                  format="DD/MM/YYYY"
                />
              </Form.Item>

              <Form.Item
                label={<span className="text-sm font-semibold text-gray-800">Notes</span>}
                name="notes"
              >
                <Input 
                  className="w-full" 
                  placeholder="Additional notes"
                />
              </Form.Item>
          </div>

          {/* Col 2 */}
          <div className="space-y-6">
              <Form.Item
                label={
                  <span className="text-sm font-semibold text-gray-800">
                    Full Name <span className="text-red-500">*</span>
                  </span>
                }
                name="fullName"
                rules={[{ required: true, message: 'Please enter Full Name' }]}
              >
                <Input 
                  className="w-full" 
                  placeholder="Enter full name"
                />
              </Form.Item>

              <Form.Item
                label={
                  <span className="text-sm font-semibold text-gray-800">
                    Mail Id <span className="text-red-500">*</span>
                  </span>
                }
                name="mailId"
                rules={[
                  { required: true, message: 'Please enter Mail Id' },
                  { type: 'email', message: 'Please enter a valid email address' }
                ]}
              >
                <Input 
                  className="w-full" 
                  placeholder="Enter email"
                />
              </Form.Item>

              <Form.Item
                label={
                  <span className="text-sm font-semibold text-gray-800">
                    Start Time <span className="text-red-500">*</span>
                  </span>
                }
                name="startTime"
                rules={[{ required: true, message: 'Please select Start Time' }]}
              >
                <TimePicker 
                  className="w-full" 
                  placeholder="Select time slots" 
                  suffixIcon={<HistoryOutlined className="text-gray-500"/>}
                  format="HH:mm"
                />
              </Form.Item>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-800">Medical Report</label>
                <Upload {...uploadProps}>
                  <div className="flex rounded-md overflow-hidden border border-gray-200 h-[40px] cursor-pointer">
                      <div className="bg-blue-900 text-white px-4 flex items-center text-xs font-medium hover:bg-blue-800">Choose File</div>
                      <div className="bg-white flex items-center px-3 text-gray-400 text-xs w-full">
                        {fileList.length > 0 ? fileList[0].name : 'No File Chosen'}
                      </div>
                  </div>
                </Upload>
              </div>
          </div>

          {/* Col 3 */}
          <div className="space-y-6">
              <Form.Item
                label={
                  <span className="text-sm font-semibold text-gray-800">
                    Gender <span className="text-red-500">*</span>
                  </span>
                }
                name="gender"
                rules={[{ required: true, message: 'Please select Gender' }]}
              >
                <Select 
                  placeholder="Select option" 
                  className="w-full block"
                >
                  <Option value="male">Male</Option>
                  <Option value="female">Female</Option>
                  <Option value="other">Other</Option>
                </Select>
              </Form.Item>

              <Form.Item
                label={
                  <span className="text-sm font-semibold text-gray-800">
                    Service Duration <span className="text-red-500">*</span>
                  </span>
                }
                name="serviceDuration"
                rules={[{ required: true, message: 'Please select Service Duration' }]}
              >
                <Select 
                  placeholder="Select option" 
                  className="w-full block"
                >
                  <Option value="1_hour">1 Hour</Option>
                  <Option value="2_hours">2 Hours</Option>
                  <Option value="4_hours">4 Hours</Option>
                  <Option value="8_hours">8 Hours</Option>
                  <Option value="12_hours">12 Hours</Option>
                  <Option value="24_hours">24 Hours</Option>
                </Select>
              </Form.Item>

              <Form.Item
                label={
                  <span className="text-sm font-semibold text-gray-800">
                    End Date <span className="text-red-500">*</span>
                  </span>
                }
                name="endDate"
                rules={[{ required: true, message: 'Please select End Date' }]}
              >
                <DatePicker 
                  className="w-full" 
                  placeholder="dd/mm/yyyy" 
                  suffixIcon={<CalendarOutlined className="text-gray-500"/>}
                  format="DD/MM/YYYY"
                />
              </Form.Item>
          </div>

          {/* Col 4 */}
          <div className="space-y-6">
              <Form.Item
                label={
                  <span className="text-sm font-semibold text-gray-800">
                    Date of Birth <span className="text-red-500">*</span>
                  </span>
                }
                name="dateOfBirth"
                rules={[{ required: true, message: 'Please select Date of Birth' }]}
              >
                <DatePicker 
                  className="w-full" 
                  placeholder="dd/mm/yyyy" 
                  suffixIcon={<CalendarOutlined className="text-gray-500"/>}
                  format="DD/MM/YYYY"
                />
              </Form.Item>

              <Form.Item
                label={
                  <span className="text-sm font-semibold text-gray-800">
                    No of Days <span className="text-red-500">*</span>
                  </span>
                }
                name="noOfDays"
                rules={[{ required: true, message: 'Please enter No of Days' }]}
              >
                <Input 
                  className="w-full" 
                  placeholder="Enter number of days"
                  type="number"
                />
              </Form.Item>

              <Form.Item
                label={
                  <span className="text-sm font-semibold text-gray-800">
                    End Time <span className="text-red-500">*</span>
                  </span>
                }
                name="endTime"
                rules={[{ required: true, message: 'Please select End Time' }]}
              >
                <TimePicker 
                  className="w-full" 
                  placeholder="Select time slots" 
                  suffixIcon={<HistoryOutlined className="text-gray-500"/>}
                  format="HH:mm"
                />
              </Form.Item>
          </div>
        </div>

        <div className="flex justify-center mt-12 mb-6">
          <Button 
            type="primary" 
            htmlType="submit"
            className="bg-blue-900 hover:bg-blue-800 w-40 h-11 text-base rounded-md font-medium"
          >
            Book Now
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default AddPatientAppointment;
