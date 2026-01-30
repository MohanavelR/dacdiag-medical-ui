import React, { useState } from 'react';
import { Modal, Button, Typography } from 'antd';
import { CheckOutlined } from '@ant-design/icons';


const { Title, Text } = Typography;

// 2. Add specific paths for each item
const detailItems = [
  {
    title: "Personal Information",
    description: "Basic details to identify and contact you.",
    path: "/profile/personal-info"
  },
  {
    title: "Professional Information",
    description: "Details about your experience, specialization, and practice.",
    path: "/profile/professional-info"
  },
  {
    title: "Educational Details",
    description: "Information about your academic qualifications.",
    path: "/profile/education"
  },
  {
    title: "Consultation Fees",
    description: "Set your consultation charges for appointments.",
    path: "/profile/fees"
  }
];

const DetailsModal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // 3. Initialize navigation


  const showModal = () => setIsModalOpen(true);
  const handleCancel = () => setIsModalOpen(false);

  // Function to handle navigation and close modal
 

  return (
    <div className="p-10 flex justify-center bg-gray-100 h-screen items-center">
      <Button type="primary" onClick={showModal} size="large" className="bg-indigo-900">
        Show Details Modal
      </Button>

      <Modal
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        centered
        width={500}
        closeIcon={<span className="text-gray-400 text-xl">×</span>}
        className="rounded-2xl overflow-hidden"
        styles={{
            content: { borderRadius: '16px', padding: '32px' } 
        }}
      >
        <div className="mb-6">
          <Title level={2} className="text-blue-900 mb-2 font-bold" style={{ color: '#1e1b4b', marginBottom: '8px' }}>
            Details to Provide
          </Title>
          <Text type="secondary" className="text-gray-500 text-base">
            The following are information we want from you.
          </Text>
        </div>

        <div className="flex flex-col gap-4">
          {detailItems.map((item, index) => (
            <div 
              key={index} 
              onClick={() => handleItemClick(item.path)} // 4. Add Click Handler
              className="flex items-start gap-4 p-4 border border-gray-100 rounded-2xl bg-white hover:bg-indigo-50 hover:border-indigo-200 transition-all cursor-pointer group"
            >
              {/* Icon Container */}
              <div className="flex-shrink-0">
                {/* Added group-hover effect to icon background */}
                <div className="w-12 h-12 rounded-full bg-indigo-50 group-hover:bg-white flex items-center justify-center transition-colors">
                  <div className="w-8 h-8 rounded-full bg-indigo-800 flex items-center justify-center shadow-md">
                     <CheckOutlined className="text-white text-lg font-bold" />
                  </div>
                </div>
              </div>

              {/* Text Content */}
              <div className="flex flex-col">
                <Text strong className="text-lg text-gray-800 leading-tight mb-1 group-hover:text-indigo-900 transition-colors">
                  {item.title}
                </Text>
                <Text type="secondary" className="text-gray-500 leading-snug">
                  {item.description}
                </Text>
              </div>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
};

export default DetailsModal;
