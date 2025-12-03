import React from "react";

const SurveillanceFeed: React.FC = () => {
  const videoSrc = "/cctv-hallway.mp4"; // file inside public/

  return (
    <div className="rounded-2xl shadow-md bg-white p-4 space-y-3">
      <h2 className="text-lg font-semibold">Surveillance Camera – Hallway</h2>
      <video
        src={videoSrc}
        controls
        autoPlay
        loop
        className="w-full max-w-md rounded-xl bg-black"
      />
      <p className="text-xs text-slate-600">
        Demo CCTV feed. In the real system this would be a live IP camera
        stream (RTSP → HLS/MJPEG → browser).
      </p>
    </div>
  );
};

export default SurveillanceFeed;