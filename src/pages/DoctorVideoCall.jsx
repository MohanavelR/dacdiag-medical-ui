import React, { useState, useEffect, useRef } from "react";
import { Modal, Button, Avatar, Typography } from "antd";
import {
  AudioOutlined,
  AudioMutedOutlined,
  VideoCameraOutlined,
  VideoCameraAddOutlined,
  PhoneOutlined,
  CloseOutlined,
  FullscreenOutlined,
  FullscreenExitOutlined,
  SwapOutlined,
} from "@ant-design/icons";
import AgoraRTC from "agora-rtc-sdk-ng";

const { Title, Text } = Typography;

const AGORA_APP_ID = "0f99bf20ee514434a102110cdd2eefb7";

const VideoCallModal = ({
  open,
  onClose,
  patientName = "Patient",
  patientInitials = "PT",
}) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isJoined, setIsJoined] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSwapped, setIsSwapped] = useState(false);

  const token = sessionStorage.getItem("agoraToken");
  const channelName = sessionStorage.getItem("agoraChannelName");
  const uid = sessionStorage.getItem("uid") || null;

  // Agora References
  const clientRef = useRef(null);
  const localAudioTrackRef = useRef(null);
  const localVideoTrackRef = useRef(null);
  const remoteUsersRef = useRef({});
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);

  // Initialize Agora Client
  useEffect(() => {
    if (open) {
      clientRef.current = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
      joinCall();
    }

    return () => {
      if (open) {
        leaveCall();
      }
    };
  }, [open]);

  // Handle video swap - replay videos when swapped
  useEffect(() => {
    if (!isJoined) return;

    // Replay local video
    if (localVideoTrackRef.current) {
      const localContainer = isSwapped ? 
        document.getElementById("local-video-main") : 
        localVideoRef.current;
      
      if (localContainer) {
        localVideoTrackRef.current.stop();
        localVideoTrackRef.current.play(localContainer);
      }
    }

    // Replay remote video
    const remoteUser = Object.values(remoteUsersRef.current)[0];
    if (remoteUser && remoteUser.videoTrack) {
      const remoteContainer = isSwapped ? 
        remoteVideoRef.current : 
        document.getElementById("remote-video-container");
      
      if (remoteContainer) {
        remoteUser.videoTrack.stop();
        remoteUser.videoTrack.play(remoteContainer);
      }
    }
  }, [isSwapped, isJoined]);

  // Join Agora Channel
  const joinCall = async () => {
    try {
      const client = clientRef.current;
      if (!client) return;

      console.log("=== Agora Config ===");
      console.log("App ID:", AGORA_APP_ID);
      console.log("Channel:", channelName);
      console.log("Token:", token ? token.substring(0, 20) + "..." : "null");

      // Join the channel
      await client.join(AGORA_APP_ID, channelName, token, uid);
      console.log("✅ Successfully joined channel");

      // Create local audio and video tracks
      localAudioTrackRef.current = await AgoraRTC.createMicrophoneAudioTrack();
      localVideoTrackRef.current = await AgoraRTC.createCameraVideoTrack();
      console.log("✅ Local tracks created");

      // Play local video
      if (localVideoRef.current && localVideoTrackRef.current) {
        localVideoTrackRef.current.play(localVideoRef.current);
        console.log("✅ Playing local video");
      }

      // Publish local tracks
      await client.publish([
        localAudioTrackRef.current,
        localVideoTrackRef.current,
      ]);
      console.log("✅ Published local tracks");

      // Handle user published (remote user joins)
      client.on("user-published", async (user, mediaType) => {
        console.log(
          "🎥 Remote user published:",
          user.uid,
          "mediaType:",
          mediaType
        );
        try {
          // Subscribe to remote user
          await client.subscribe(user, mediaType);
          console.log("✅ Subscribed to remote user:", user.uid, mediaType);

          if (mediaType === "video") {
            remoteUsersRef.current[user.uid] = user;
            // Wait a bit for the DOM to be ready
            setTimeout(() => {
              const remoteContainer = isSwapped ? 
                remoteVideoRef.current : 
                document.getElementById("remote-video-container");
              
              if (remoteContainer && user.videoTrack) {
                // Play remote video
                user.videoTrack.play(remoteContainer);
                console.log("✅ Playing remote video for user:", user.uid);
              } else {
                console.error(
                  "❌ Remote container not found or no video track"
                );
              }
            }, 100);
          }

          if (mediaType === "audio" && user.audioTrack) {
            user.audioTrack.play();
            console.log("✅ Playing remote audio for user:", user.uid);
          }
        } catch (error) {
          console.error("❌ Error subscribing to remote user:", error);
        }
      });

      // Handle user unpublished
      client.on("user-unpublished", (user, mediaType) => {
        console.log("📴 Remote user unpublished:", user.uid, mediaType);
        if (mediaType === "video") {
          delete remoteUsersRef.current[user.uid];
        }
      });

      // Handle user left
      client.on("user-left", (user) => {
        console.log("👋 Remote user left:", user.uid);
        delete remoteUsersRef.current[user.uid];
      });

      setIsJoined(true);
    } catch (error) {
      console.error("❌ Error joining call:", error);
      alert("Failed to join call. Check console for details.");
    }
  };

  // Leave Agora Channel
  const leaveCall = async () => {
    try {
      if (localAudioTrackRef.current) {
        localAudioTrackRef.current.close();
        localAudioTrackRef.current = null;
      }

      if (localVideoTrackRef.current) {
        localVideoTrackRef.current.close();
        localVideoTrackRef.current = null;
      }

      if (clientRef.current) {
        await clientRef.current.leave();
      }

      remoteUsersRef.current = {};
      setIsJoined(false);
      
      // Exit fullscreen if active
      if (document.fullscreenElement) {
        document.exitFullscreen();
      }
      
      onClose();
    } catch (error) {
      console.error("Error leaving call:", error);
    }
  };

  // Toggle Mute
  const toggleMute = async () => {
    if (localAudioTrackRef.current) {
      await localAudioTrackRef.current.setEnabled(isMuted);
      setIsMuted(!isMuted);
    }
  };

  // Toggle Video
  const toggleVideo = async () => {
    if (localVideoTrackRef.current) {
      await localVideoTrackRef.current.setEnabled(isVideoOff);
      setIsVideoOff(!isVideoOff);
    }
  };

  // Toggle Fullscreen
  const toggleFullscreen = () => {
    const modalElement = document.querySelector('.ant-modal');
    
    if (!document.fullscreenElement) {
      if (modalElement?.requestFullscreen) {
        modalElement.requestFullscreen();
        setIsFullscreen(true);
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  // Listen for fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Swap Videos
  const swapVideos = () => {
    console.log("🔄 Swapping videos");
    setIsSwapped(!isSwapped);
  };

  return (
    <Modal
      open={open}
      onCancel={leaveCall}
      footer={null}
      width="100%"
      style={{ top: 0, paddingBottom: 0, maxWidth: "100vw" }}
      bodyStyle={{ height: "100vh", padding: 0 }}
      closable={false}
    >
      <div className="h-full flex flex-col bg-gray-900">
        {/* Header */}
        <div className="flex justify-between items-center p-4 bg-gray-800 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <Avatar size={40} className="bg-blue-500">
              {patientInitials}
            </Avatar>
            <div>
              <Title level={5} className="!text-white !mb-0">
                {patientName}
              </Title>
              <Text className="text-gray-400 text-sm">
                {isJoined ? "Connected" : "Connecting..."}
              </Text>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              type="text"
              icon={isFullscreen ? <FullscreenExitOutlined /> : <FullscreenOutlined />}
              onClick={toggleFullscreen}
              size="large"
              className="text-gray-400 hover:text-white text-2xl"
              title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            />
            <Button
              type="text"
              icon={<CloseOutlined />}
              onClick={leaveCall}
              size="large"
              className="text-gray-500 hover:text-gray-700 text-2xl"
            />
          </div>
        </div>

        {/* Video Container */}
        <div className="flex-1 relative bg-black">
          {/* Main Video */}
          <div className="absolute inset-0 w-full h-full bg-gray-800">
            {/* Remote video (when not swapped) */}
            {!isSwapped && (
              <div
                id="remote-video-container"
                className="w-full h-full"
              >
                {!Object.keys(remoteUsersRef.current).length && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <Avatar size={120} className="bg-blue-500 mb-4">
                      <span className="text-4xl">{patientInitials}</span>
                    </Avatar>
                    <Text className="text-white text-lg">
                      {isJoined ? "Waiting for patient to join..." : "Connecting..."}
                    </Text>
                  </div>
                )}
              </div>
            )}

            {/* Local video (when swapped) */}
            {isSwapped && (
              <div
                id="local-video-main"
                className="w-full h-full"
              />
            )}
          </div>

          {/* Picture in Picture */}
          <div
            className="absolute top-4 right-4 w-48 h-36 bg-gray-700 rounded-lg overflow-hidden shadow-2xl border-2 border-gray-600 cursor-pointer hover:border-blue-500 transition-all"
            onClick={swapVideos}
            title="Click to swap videos"
          >
            {/* Local video (when not swapped) */}
            {!isSwapped && (
              <div ref={localVideoRef} className="w-full h-full" />
            )}

            {/* Remote video (when swapped) */}
            {isSwapped && (
              <div ref={remoteVideoRef} className="w-full h-full">
                {!Object.keys(remoteUsersRef.current).length && (
                  <div className="w-full h-full flex items-center justify-center bg-gray-800">
                    <Avatar size={48} className="bg-blue-500">
                      {patientInitials}
                    </Avatar>
                  </div>
                )}
              </div>
            )}

            <div className="absolute bottom-2 right-2">
              <SwapOutlined className="text-white text-lg opacity-70" />
            </div>
          </div>

          {/* Video Controls */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4">
            <Button
              shape="circle"
              icon={
                isMuted ? (
                  <AudioMutedOutlined />
                ) : (
                  <AudioOutlined />
                )
              }
              onClick={toggleMute}
              danger={isMuted}
              className={`!w-14 !h-14 text-2xl shadow-lg ${
                isMuted ? "" : "!bg-gray-700 !border-gray-700"
              }`}
              title={isMuted ? "Unmute" : "Mute"}
            />

            <Button
              shape="circle"
              icon={
                isVideoOff ? (
                  <VideoCameraAddOutlined />
                ) : (
                  <VideoCameraOutlined />
                )
              }
              onClick={toggleVideo}
              danger={isVideoOff}
              className={`!w-14 !h-14 text-2xl shadow-lg ${
                isVideoOff ? "" : "!bg-gray-700 !border-gray-700"
              }`}
              title={isVideoOff ? "Turn on camera" : "Turn off camera"}
            />

            <Button
              shape="circle"
              icon={<PhoneOutlined />}
              onClick={leaveCall}
              danger
              className="!w-14 !h-14 text-2xl shadow-lg hover:!bg-red-700"
              title="End call"
            />
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default VideoCallModal;
