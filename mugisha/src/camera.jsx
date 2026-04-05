import React, { useRef, useEffect } from "react";

function Camera() {
  const videoRef = useRef(null);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });
        videoRef.current.srcObject = stream;
      } catch (error) {
        console.error("Error accessing camera:", error);
      }
    };

    startCamera();

    // Cleanup: stop camera when component unmounts
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        let tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div>
      <h2>Camera Preview</h2>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        width="400"
        height="300"
        style={{ border: "2px solid black" }}
      />
    </div>
  );
}

export default Camera;