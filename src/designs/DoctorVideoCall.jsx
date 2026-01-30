import React, { useState, useEffect, useRef } from "react";
import { Modal, Button, Avatar, Typography } from "antd";
import {
  AudioOutlined,
  AudioMutedOutlined,
  VideoCameraOutlined,
  VideoCameraAddOutlined,
  PhoneOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import AgoraRTC from "agora-rtc-sdk-ng";

const { Title, Text } = Typography;

const AGORA_APP_ID = "0f99bf20ee514434a102110cdd2eefb7"

const VideoCallModal = ({
  open,
  onClose,
  patientName = "Patient",
  patientInitials = "PT",
}) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isJoined, setIsJoined] = useState(false);
  const token= sessionStorage.getItem("agoraToken")
  const channelName=sessionStorage.getItem("agoraChannelName")
  const uid=sessionStorage.getItem("uid")|| null

  // Agora References
  const clientRef = useRef(null);
  const localAudioTrackRef = useRef(null);
  const localVideoTrackRef = useRef(null);
  const remoteUsersRef = useRef({});
  const localVideoRef = useRef(null);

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
      await client.join(AGORA_APP_ID, channelName, token,uid);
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
              const remoteContainer = document.getElementById(
                "remote-video-container"
              );
              if (remoteContainer && user.videoTrack) {
                // Clear existing content
                remoteContainer.innerHTML = "";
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
        // Clear remote video container
        const remoteContainer = document.getElementById(
          "remote-video-container"
        );
        if (remoteContainer) {
          remoteContainer.innerHTML = "";
        }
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

  return (
    <Modal
      open={open}
      onCancel={leaveCall}
      footer={null}
      width="100%"
      centered
      closable={false}
      styles={{
        body: { padding: 0, height: "90vh" },
      }}
      style={{ top: 20, maxWidth: "95vw" }}
    >
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b bg-white">
          <Title level={3} className="!m-0 text-gray-800">
            Video Call with {patientName}
          </Title>
          <Button
            type="text"
            icon={<CloseOutlined />}
            onClick={leaveCall}
            size="large"
            className="text-gray-500 hover:text-gray-700 text-2xl"
          />
        </div>

        {/* Video Container */}
        <div className="flex-1 bg-gray-900 relative overflow-hidden">
          {/* Remote Video (Patient) - Full Screen */}
          <div
            id="remote-video-container"
            className="w-full h-full bg-gray-800"
          >
            {!Object.keys(remoteUsersRef.current).length && (
              <div className="w-full h-full flex items-center justify-center text-white">
                <div className="text-center">
                  <Avatar
                    size={128}
                    className="mx-auto bg-white bg-opacity-20 text-6xl font-bold mb-4"
                  >
                    {patientInitials}
                  </Avatar>
                  <Text className="text-xl font-semibold text-white block">
                    {isJoined
                      ? "Waiting for patient to join..."
                      : "Connecting..."}
                  </Text>
                </div>
              </div>
            )}
          </div>

          {/* Local Video (Doctor) - Picture in Picture */}
          <div className="absolute bottom-4 right-4 w-48 h-36 bg-gray-800 rounded-xl overflow-hidden shadow-lg border-2 border-white">
            <div
              ref={localVideoRef}
              id="local-video-container"
              className="w-full h-full"
            />
          </div>

          {/* Video Controls */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-4">
            <Button
              type="primary"
              shape="circle"
              size="large"
              icon={isMuted ? <AudioMutedOutlined /> : <AudioOutlined />}
              onClick={toggleMute}
              danger={isMuted}
              className={`!w-14 !h-14 text-2xl shadow-lg ${
                isMuted ? "" : "!bg-gray-700 !border-gray-700"
              }`}
              title={isMuted ? "Unmute" : "Mute"}
            />

            <Button
              type="primary"
              shape="circle"
              size="large"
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
              type="primary"
              shape="circle"
              size="large"
              icon={<PhoneOutlined className="rotate-[135deg]" />}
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
