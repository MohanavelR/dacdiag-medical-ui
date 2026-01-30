import React, { useEffect,useState } from 'react';
import { useParams,useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Tag, Avatar, Spin, Empty } from 'antd';
import { 
  ShareAltOutlined,
  BookOutlined,
  TrophyOutlined,
  UserOutlined
} from '@ant-design/icons';
import { useDoctorProfile } from '../../store/patientSlice'; 

const BioItem = ({ title, institution, year }) => (
  <div className="flex gap-4 mb-6 last:mb-0">
    <div className="flex-shrink-0">
      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
        <BookOutlined className="text-lg" />
      </div>
    </div>
    <div>
      <h4 className="font-bold text-gray-800 text-sm">{title}</h4>
      <p className="text-xs text-gray-500 mt-1">{institution}</p>
      <p className="text-xs text-gray-400 mt-1">{year}</p>
    </div>
  </div>
);

const ReviewCard = ({ rating, name, text, date }) => (
  <div className="bg-gray-50 p-4 rounded-xl mb-4 border border-gray-100">
    <div className="flex justify-between items-start mb-2">
      <div className="flex items-center gap-2">
         <span className="font-bold text-gray-800 flex items-center gap-1">
           <span className="text-yellow-500">★</span> {rating}
         </span>
         <Tag color="success" className="border-none bg-green-100 text-green-700">Good</Tag>
      </div>
      <span className="text-xs text-gray-400 font-medium">{date}</span>
    </div>
    <p className="text-sm text-gray-600 mb-4 leading-relaxed">{text}</p>
    <div className="flex items-center gap-3">
       <Avatar src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`} />
       <span className="font-semibold text-gray-800 text-sm">{name}</span>
    </div>
  </div>
);

export default function DoctorProfileContent() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate=useNavigate()
  const { selectedDoctor, isLoading } = useSelector(
    (state) => state.patient
  );
  
  function navAddFunction(){
  if (id){
     sessionStorage.setItem("doctor_id",id)
     navigate("/patient/add-appointment")
  } 
  }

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

  /* ============================
     Derived Data
  ============================ */
  const imageUrl = `https://ui-avatars.com/api/?name=${selectedDoctor.name}&background=0D8ABC&color=fff&size=256`;
  
  return (
    <div className="w-full p-6 md:p-10 bg-gray-50">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Doctor Profile</h1>

      <div className="flex flex-col xl:flex-row gap-6">
        
        {/* --- Left Column (Profile & Bio) --- */}
        <div className="w-full xl:w-1/3 flex flex-col gap-6">
          
          {/* Profile Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div className="flex gap-4">
                <Avatar 
                  size={96}
                  src={imageUrl}
                  icon={<UserOutlined />}
                  className="rounded-lg"
                />
                <div>
                  <h2 className="text-lg font-bold text-gray-800">{selectedDoctor.name || 'N/A'}</h2>
                  <p className="text-xs text-gray-500 mb-1">MBBS, M.D, Cardiology</p>
                  <p className="text-xs text-gray-400">License Number : {selectedDoctor.reg_no || 'ML566659898'}</p>
                  <p className="font-bold text-blue-900 mt-2">₹1199 <span className="text-gray-400 font-normal text-xs">per consultation</span></p>
                </div>
              </div>
              <div className="flex gap-2">
                 <Tag color="green" className="m-0 bg-green-50 text-green-600 border-green-200">Cardiology</Tag>
                 <ShareAltOutlined className="text-gray-400 text-lg cursor-pointer hover:text-blue-600"/>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-y-4 gap-x-2 my-6">
               <div>
                 <p className="text-xs text-gray-400 mb-1">Mobile Number</p>
                 <p className="text-sm font-medium text-gray-700">{selectedDoctor.phone || 'N/A'}</p>
               </div>
               <div>
                 <p className="text-xs text-gray-400 mb-1">Mail Id</p>
                 <p className="text-sm font-medium text-gray-700 truncate">{selectedDoctor.email || 'N/A'}</p>
               </div>
               <div>
                 <p className="text-xs text-gray-400 mb-1">Gender</p>
                 <p className="text-sm font-medium text-gray-700 capitalize">{selectedDoctor.gender || 'N/A'}</p>
               </div>
               <div>
                 <p className="text-xs text-gray-400 mb-1">Language Known</p>
                 <p className="text-sm font-medium text-gray-700">Speaks Tamil, Hindi, English</p>
               </div>
            </div>

            <Button type="primary" block size="large" onClick={navAddFunction} className="bg-blue-900 h-12 rounded-lg font-medium">
              Appointment
            </Button>
          </div>

          {/* Bio / Education Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-6">Bio</h3>
            <BioItem 
              title="Bachelor of Science in Biology" 
              institution="University of California, Los Angeles (UCLA)" 
              year="2006 – 2010" 
            />
            <BioItem 
              title="Doctor of Medicine (MD)" 
              institution="Harvard Medical School" 
              year="2010 – 2014" 
            />
            <BioItem 
              title="Internal Medicine Residency" 
              institution="Massachusetts General Hospital" 
              year="2014 – 2017" 
            />
            <BioItem 
              title="Cardiology Fellowship" 
              institution="Cleveland Clinic" 
              year="2017 – 2020" 
            />
          </div>

        </div>

        {/* --- Right Column (Details & Reviews) --- */}
        <div className="w-full xl:w-2/3 flex flex-col gap-6">
          
          {/* About & Awards */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4">About the Doctor</h3>
            <p className="text-sm text-gray-500 leading-7 mb-6">
              Dr. Rashmi Gupta Bajpai is an Internal Medicine specialist with an MBBS from Government Medical College, Trivandrum and an MD in General Medicine from Government Medical College, Patiala. She has completed a Fellowship in Non-Invasive Cardiology from BMJ Heart Center, Bangalore and a mini-fellowship in Contrast Echocardiography from the University of Virginia, USA. With over 24 years of clinical and academic experience, Dr. Rashmi has served at leading institutions including PGIMER Chandigarh.
            </p>

            <h3 className="text-lg font-bold text-gray-800 mb-3">Specializations</h3>
            <p className="text-sm text-gray-500 mb-6">Cardiology, Dermatology, Pediatrics</p>

            <h3 className="text-lg font-bold text-gray-800 mb-4">Awards</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[1, 2, 3, 4].map((item) => (
                 <div key={item} className="bg-gray-50 rounded-xl py-6 flex flex-col items-center justify-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                      <TrophyOutlined className="text-lg" />
                    </div>
                    <span className="text-xs text-gray-500 font-medium">Awards {item}</span>
                 </div>
               ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-1">Reviews</h3>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-yellow-500 text-lg">★</span>
              <span className="font-bold text-gray-800">5</span>
              <Tag color="success" className="bg-green-100 text-green-700 border-none">Good</Tag>
              <span className="text-gray-400 text-sm ml-1">Based On 122 Ratings</span>
            </div>

            <ReviewCard 
              rating={5} 
              date="5 Days Ago"
              name="Karthik Vijayakumar Reddy" 
              text="Harry Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt."
            />
            <ReviewCard 
              rating={4} 
              date="5 Days Ago"
              name="Ravi" 
              text="Harry Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt."
            />
            <div className="opacity-50">
              {/* Faded partial card to mimic scrolling/more content */}
              <ReviewCard 
                rating={3} 
                date="5 Days Ago"
                name="Anonymous" 
                text="Good service generally but wait times were long..."
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
