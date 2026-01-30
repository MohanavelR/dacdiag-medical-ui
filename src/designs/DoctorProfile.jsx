import React from 'react';
import { 
  Layout, 
  Menu, 
  Avatar, 
  Button, 
  Card, 
  Row, 
  Col, 
  Typography, 
  Tag, 
  Timeline, 
  Rate, 
  List, 
  Divider 
} from 'antd';
import { 
  AppstoreOutlined, 
  FileAddOutlined, 
  UserOutlined, 
  ShopOutlined, 
  CalendarOutlined, 
  ShoppingCartOutlined, 
  HistoryOutlined, 
  DownloadOutlined, 
  BankOutlined, 
  GlobalOutlined,
  FacebookFilled,
  TwitterSquareFilled,
  InstagramFilled,
  LinkedinFilled,
  PhoneFilled,
  MailFilled,
  EnvironmentFilled
} from '@ant-design/icons';

const { Header, Sider, Content, Footer } = Layout;
const { Title, Text, Paragraph } = Typography;

// --- Mock Data ---

const doctorInfo = {
  name: "Dr. John Smith",
  degrees: "MBBS, M.D, Cardiology",
  license: "NL565659898",
  hospital: "Downtown Medical Clinic",
  gender: "Male",
  dob: "12/08/2025",
  phone: "+91 8438298692",
  altPhone: "+91 8438298692",
  email: "johnsmith@gmail.com",
  experience: "10+ years",
  regCouncil: "johnsmith@gmail.com", // Keeping as per image text
  regYear: "2023",
  languages: "Speaks Tamil, Hindi, English",
  address: "123, ABC Street, XYZ Nagar, Salem, Tamilnadu - 636309",
  about: "Dr. Rashmi Gupta Bajpai is an Internal Medicine specialist with an MBBS from Government Medical College, Trivandrum and an MD in General Medicine from Government Medical College, Patiala. She has completed a Fellowship in Non-Invasive Cardiology from BMJ Heart Center, Bangalore.",
  specializations: ["Cardiology", "Dermatology", "Pediatrics"],
  bank: {
    name: "State Bank Of India",
    holder: "Arun",
    accNum: "SBIN00038242",
    branch: "Salem"
  }
};

const documents = [
  { name: "Aadhaar", icon: "📄" },
  { name: "Pan", icon: "📄" },
  { name: "Medical License Certificate", icon: "📄" },
  { name: "Digital Signature", icon: "📄" },
];

const education = [
  { title: "Bachelor of Science in Biology", loc: "University of California, Los Angeles (UCLA)", year: "2006 – 2010" },
  { title: "Doctor of Medicine (MD)", loc: "Harvard Medical School", year: "2010 – 2014" },
  { title: "Internal Medicine Residency", loc: "Massachusetts General Hospital", year: "2014 – 2017" },
  { title: "Cardiology Fellowship", loc: "Cleveland Clinic", year: "2017 – 2020" },
];

const fees = [
  { type: "Standard", first: "₹ 400", follow: "₹ 200" }, // Mock values based on image layout
  { type: "Premium", first: "₹ 600", follow: "₹ 300" },
  { type: "Concessional", first: "₹ 200", follow: "₹ 100" },
];

const reviews = [
  { name: "Karthik Vijayakumar Reddy", rating: 5, tag: "Good", date: "5 Days Ago", text: "Harry Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  { name: "Ravi", rating: 4, tag: "Good", date: "5 Days Ago", text: "Harry Lorem ipsum dolor sit amet..." },
  { name: "Murali", rating: 3, tag: "Average", date: "5 Days Ago", text: "Harry Lorem ipsum dolor sit amet..." },
];

// --- Components ---

const Sidebar = () => (
  <Sider width={250} className="bg-white border-r border-gray-200 hidden md:block" theme="light">
    <div className="p-6 flex items-center gap-2">
      {/* Logo Placeholder */}
      <div className="text-2xl font-bold text-blue-900 flex items-center gap-2">
         <span className="bg-red-500 rounded-full p-1 text-white text-xs">✚</span> DACDIAG
      </div>
    </div>
    <Menu mode="inline" defaultSelectedKeys={['7']} className="border-none text-gray-600">
      <Menu.Item key="1" icon={<AppstoreOutlined />}>Dashboard</Menu.Item>
      <Menu.Item key="2" icon={<FileAddOutlined />}>New Request</Menu.Item>
      <Menu.Item key="3" icon={<UserOutlined />}>Patient</Menu.Item>
      <Menu.Item key="4" icon={<ShopOutlined />}>Shop</Menu.Item>
      <Menu.Item key="5" icon={<CalendarOutlined />}>Schedule</Menu.Item>
      <Menu.Item key="6" icon={<ShoppingCartOutlined />}>Cart</Menu.Item>
      <Menu.Item key="7" icon={<HistoryOutlined />}>My Orders</Menu.Item>
      <Menu.Item key="8" className="mt-4 border border-blue-900 text-blue-900 rounded-lg font-medium">
        Profile
      </Menu.Item>
    </Menu>
  </Sider>
);

const ProfileHeader = () => (
  <div className="flex justify-between items-center mb-6">
    <Title level={2} className="m-0 text-gray-800">My Profile</Title>
    <div className="flex gap-3">
      <Button type="primary" className="bg-blue-800 border-blue-800 rounded-full px-6">Share My Profile</Button>
      <Button className="bg-blue-800 text-white border-none rounded-full px-6 hover:bg-blue-700 hover:text-white">Action</Button>
    </div>
  </div>
);

const InfoItem = ({ label, value }) => (
  <div className="mb-4">
    <Text type="secondary" className="block text-xs font-semibold uppercase">{label}</Text>
    <Text strong className="text-gray-800 text-sm">{value}</Text>
  </div>
);

const MainContent = () => (
  <div className="p-6 bg-gray-50 min-h-screen">
    <ProfileHeader />

    <Row gutter={[24, 24]}>
      {/* --- Left Column --- */}
      <Col xs={24} lg={8}>
        {/* Profile Card */}
        <Card className="rounded-2xl shadow-sm mb-6 border-gray-100">
          <div className="flex gap-4 mb-6">
            <Avatar size={64} src="https://i.pravatar.cc/150?img=11" className="border-2 border-gray-100" />
            <div>
              <Title level={5} className="m-0">{doctorInfo.name}</Title>
              <Text type="secondary" className="text-xs block mb-1">{doctorInfo.degrees}</Text>
              <Text type="secondary" className="text-xs block">License: {doctorInfo.license}</Text>
              <Text type="secondary" className="text-xs block">Hospital: {doctorInfo.hospital}</Text>
            </div>
          </div>
          
          <Row gutter={16}>
            <Col span={12}><InfoItem label="Gender" value={doctorInfo.gender} /></Col>
            <Col span={12}><InfoItem label="Date of Birth" value={doctorInfo.dob} /></Col>
            <Col span={12}><InfoItem label="Mobile Number" value={doctorInfo.phone} /></Col>
            <Col span={12}><InfoItem label="Alternate Number" value={doctorInfo.altPhone} /></Col>
            <Col span={24}><InfoItem label="Mail Id" value={doctorInfo.email} /></Col>
            <Col span={24}><InfoItem label="Experience" value={doctorInfo.experience} /></Col>
            <Col span={24}><InfoItem label="Address" value={doctorInfo.address} /></Col>
          </Row>
        </Card>

        {/* Documents Card */}
        <Card title="Documents" className="rounded-2xl shadow-sm mb-6 border-gray-100 head-bold">
            <List
                dataSource={documents}
                renderItem={item => (
                    <List.Item className="border-b border-gray-100 last:border-0 py-3">
                        <div className="flex items-center gap-3 w-full">
                             <div className="bg-yellow-100 p-2 rounded text-yellow-600 font-bold text-xs">PNG</div>
                             <Text className="flex-1 font-medium">{item.name}</Text>
                             <DownloadOutlined className="text-gray-400 text-lg cursor-pointer" />
                        </div>
                    </List.Item>
                )}
            />
        </Card>

        {/* Bio / Timeline Card */}
        <Card title="Bio" className="rounded-2xl shadow-sm border-gray-100">
          <Timeline className="mt-4">
            {education.map((edu, idx) => (
                <Timeline.Item key={idx} color="gray">
                    <Text strong className="block text-sm">{edu.title}</Text>
                    <Text type="secondary" className="text-xs block">{edu.loc}</Text>
                    <Text type="secondary" className="text-xs block">{edu.year}</Text>
                </Timeline.Item>
            ))}
          </Timeline>
        </Card>
      </Col>

      {/* --- Right Column --- */}
      <Col xs={24} lg={16}>
        <Card className="rounded-2xl shadow-sm border-gray-100 h-full">
            
            {/* About Section */}
            <div className="mb-8">
                <Title level={4}>About the Doctor</Title>
                <Paragraph type="secondary" className="text-sm leading-relaxed text-justify">
                    {doctorInfo.about}
                </Paragraph>
            </div>

            {/* Specializations */}
            <div className="mb-8">
                <Title level={5}>Specializations</Title>
                <div className="flex gap-2 mt-2">
                    {doctorInfo.specializations.map(tag => (
                        <Tag key={tag} className="px-3 py-1 bg-gray-100 border-none text-gray-600 rounded-md">{tag}</Tag>
                    ))}
                </div>
            </div>

            {/* Bank Details */}
            <div className="mb-8">
                <Title level={5}>Bank Details</Title>
                <Row gutter={[24, 16]} className="mt-3">
                     <Col span={6}><InfoItem label="Bank Name" value={doctorInfo.bank.name} /></Col>
                     <Col span={6}><InfoItem label="Acc Holder Name" value={doctorInfo.bank.holder} /></Col>
                     <Col span={6}><InfoItem label="Account Number" value={doctorInfo.bank.accNum} /></Col>
                     <Col span={6}><InfoItem label="Branch Name" value={doctorInfo.bank.branch} /></Col>
                </Row>
            </div>

            <Divider />

            {/* Consultation Fees */}
            <div className="mb-8">
                <Title level={5}>Consultation Fees</Title>
                <Row gutter={24} className="mt-4">
                    {fees.map((fee, i) => (
                        <Col span={8} key={i}>
                            <Text strong className="block mb-2 text-gray-700">{fee.type}</Text>
                            <div className="flex justify-between mb-1">
                                <Text type="secondary" className="text-xs">First Time Fees</Text>
                                <Text strong className="text-xs">{fee.first}</Text>
                            </div>
                            <div className="flex justify-between">
                                <Text type="secondary" className="text-xs">Follow Up Fees</Text>
                                <Text strong className="text-xs">{fee.follow}</Text>
                            </div>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* Awards */}
            <div className="mb-8">
                <Title level={5}>Awards</Title>
                <Row gutter={16} className="mt-4">
                     {[1,2,3,4].map(n => (
                         <Col span={6} key={n}>
                             <div className="bg-gray-50 h-24 rounded-lg flex flex-col items-center justify-center border border-gray-100">
                                 <div className="w-8 h-8 bg-gray-200 rounded mb-2"></div>
                                 <Text type="secondary" className="text-xs">Award {n}</Text>
                             </div>
                         </Col>
                     ))}
                </Row>
            </div>

            {/* Reviews */}
            <div>
                <Title level={5}>Reviews</Title>
                <div className="flex items-center gap-2 mb-4">
                     <Rate disabled defaultValue={5} className="text-sm text-yellow-500" />
                     <Tag color="green" className="border-none">Good</Tag>
                     <Text type="secondary" className="text-xs">Based on 122 Ratings</Text>
                </div>

                <List
                    itemLayout="horizontal"
                    dataSource={reviews}
                    renderItem={item => (
                    <div className="bg-gray-50 p-4 rounded-xl mb-3">
                         <div className="flex justify-between items-start mb-1">
                             <div className="flex gap-2 items-center">
                                 <Rate disabled value={item.rating} className="text-xs text-yellow-500" />
                                 <Tag color={item.tag === "Good" ? "green" : "orange"} className="text-xs border-none px-1 py-0">{item.tag}</Tag>
                             </div>
                             <Text type="secondary" className="text-xs">{item.date}</Text>
                         </div>
                         <Paragraph className="text-xs text-gray-500 mb-3">{item.text}</Paragraph>
                         <div className="flex items-center gap-2">
                             <Avatar size="small" icon={<UserOutlined />} />
                             <Text strong className="text-sm">{item.name}</Text>
                         </div>
                    </div>
                    )}
                />
            </div>

        </Card>
      </Col>
    </Row>
  </div>
);

const AppFooter = () => (
    <div className="bg-black text-white py-12 px-8">
        <Row gutter={[32, 32]}>
            <Col xs={24} md={6}>
                 <div className="text-2xl font-bold text-blue-500 mb-4 flex items-center gap-2">
                    <span className="bg-red-500 rounded-full w-6 h-6 flex items-center justify-center text-white text-xs">✚</span> DACDIAG
                 </div>
                 <Text className="text-gray-400 text-xs block mb-6">
                     Your trusted digital healthcare partner, providing comprehensive medical services.
                 </Text>
                 <div className="flex gap-4">
                     <FacebookFilled className="text-gray-500 hover:text-white text-lg" />
                     <TwitterSquareFilled className="text-gray-500 hover:text-white text-lg" />
                     <InstagramFilled className="text-gray-500 hover:text-white text-lg" />
                     <LinkedinFilled className="text-gray-500 hover:text-white text-lg" />
                 </div>
            </Col>
            
            <Col xs={12} md={4}>
                <Title level={5} className="text-white mb-4">Quick Links</Title>
                <ul className="list-none p-0 text-gray-400 text-xs space-y-2">
                    <li>Our Services</li>
                    <li>Medical Store</li>
                    <li>Health Blog</li>
                    <li>Contact Us</li>
                </ul>
            </Col>

            <Col xs={12} md={4}>
                <Title level={5} className="text-white mb-4">Support</Title>
                 <ul className="list-none p-0 text-gray-400 text-xs space-y-2">
                    <li>FAQs</li>
                    <li>Help Desk</li>
                    <li>Privacy Policy</li>
                </ul>
            </Col>

             <Col xs={24} md={6}>
                <Title level={5} className="text-white mb-4">Contact Info</Title>
                <div className="text-gray-400 text-xs space-y-3">
                    <div className="flex gap-2"><EnvironmentFilled /> 123 Healthcare Plaza, NY</div>
                    <div className="flex gap-2"><PhoneFilled /> +1 (234) 567-8900</div>
                    <div className="flex gap-2"><MailFilled /> support@healthcare.com</div>
                </div>
            </Col>
        </Row>
        <div className="border-t border-gray-800 mt-8 pt-8 flex justify-between text-xs text-gray-500">
            <span>© 2025 Dacdiag. All rights reserved.</span>
            <div className="flex gap-4">
                <span>Privacy Policy</span>
                <span>Terms of Service</span>
            </div>
        </div>
    </div>
)

export default function DoctorProfile() {
  return (
    <Layout className="min-h-screen">
      <Sidebar />
      <Layout>
        {/* Top Header Placeholder (White bar) */}
        <Header className="bg-white px-6 flex justify-end items-center border-b border-gray-200 h-16">
           <div className="flex gap-6 text-sm font-medium text-gray-600">
               <span>Home</span>
               <span>About</span>
               <span>Contact</span>
               <span>Your Dashboard</span>
               <Button type="primary" className="bg-blue-900 rounded-full px-6">Register</Button>
           </div>
        </Header>
        <Content>
          <MainContent />
        </Content>
        <AppFooter />
      </Layout>
    </Layout>
  );
}
