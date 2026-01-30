import React from 'react';
import {
  AudioOutlined,
  AudioMutedOutlined,
  VideoCameraOutlined,
  VideoCameraAddOutlined,
  PhoneFilled,
  SoundOutlined,
  EllipsisOutlined
} from '@ant-design/icons';

// Placeholder images (Replace with real video stream components in a real app)
// Using the specific images from your design example
const DOCTOR_IMAGE_URL = "https://i.imgur.com/8Q5qXZX.jpg"; // Cropped version of the main doctor
const PATIENT_IMAGE_URL = "https://i.imgur.com/a3M9Z9Y.jpg"; // The inset patient image

const VideoCallScreen = () => {
  // State placeholders for toggle buttons (Mic/Video)
  const [isMuted, setIsMuted] = React.useState(false);
  const [isVideoOff, setIsVideoOff] = React.useState(false);

  // Reusable style for the circular gray buttons
  const circleButtonStyle = "w-12 h-12 bg-gray-600/70 backdrop-blur-md rounded-full flex items-center justify-center text-white text-xl hover:bg-gray-500/80 transition-all cursor-pointer active:scale-95";

  return (
    // Main Container - Full Screen, Relative positioning for children
    <div className="relative h-screen w-full bg-gray-900 overflow-hidden flex justify-center items-center font-sans">
      
      {/* 1. Main Video Feed (The Doctor) */}
      {/* In a real app, this would be a <video> element */}
      <div className="absolute inset-0 w-full h-full z-0">
        <img 
          src={DOCTOR_IMAGE_URL} 
          alt="Main Doctor Feed" 
          className="w-full h-full object-cover"
        />
        {/* Optional Overlay gradient so controls pop a bit more */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30"></div>
      </div>


      {/* 2. Inset Video Feed (The Patient - Picture in Picture) */}
      <div className="absolute bottom-24 right-4 md:bottom-8 md:right-8 w-36 h-48 md:w-48 md:h-64 z-10 rounded-xl overflow-hidden shadow-2xl border-[3px] border-white/20 box-border">
         <img 
          src={PATIENT_IMAGE_URL} 
          alt="My Video Feed" 
          className="w-full h-full object-cover mirror-mode" // transform scale-x-[-1] for mirror effect usually used in self-view
        />
      </div>


      {/* 3. Control Bar (Floating Footer) */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        {/* The gray semi-transparent container */}
        <div className="flex items-center gap-3 p-3 bg-gray-800/60 backdrop-blur-lg rounded-2xl shadow-lg border border-white/10">
          
          {/* Speaker Button */}
          <button className={circleButtonStyle}>
            <SoundOutlined />
          </button>

          {/* Camera Toggle Button */}
          <button 
            className={circleButtonStyle} 
            onClick={() => setIsVideoOff(!isVideoOff)}
          >
            {isVideoOff ? <VideoCameraAddOutlined /> : <VideoCameraOutlined />}
          </button>

          {/* End Call Button (Big Red Button) */}
          <button className="h-12 px-8 bg-red-600 rounded-full flex items-center justify-center text-white text-2xl hover:bg-red-700 transition-all cursor-pointer active:scale-95 shadow-md mx-2">
            <PhoneFilled rotate={135} /> {/* Rotated phone icon for 'hang up' */}
          </button>

          {/* Microphone Toggle Button */}
          <button 
             className={circleButtonStyle}
             onClick={() => setIsMuted(!isMuted)}
          >
             {isMuted ? <AudioMutedOutlined className="text-red-400" /> : <AudioOutlined />}
          </button>

          {/* More Options Button */}
          <button className={circleButtonStyle}>
            <EllipsisOutlined className="text-2xl" style={{ transform: 'rotate(90deg)' }} />
          </button>
          
        </div>
      </div>

    </div>
  );
};

export default VideoCallScreen;
