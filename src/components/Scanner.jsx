import React, { useRef, useCallback } from 'react';
import Webcam from 'react-webcam';

const Scanner = ({ onCapture }) => {
  const webcamRef = useRef(null);

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    if (imageSrc) {
      onCapture(imageSrc);
    }
  }, [webcamRef, onCapture]);

  const videoConstraints = {
    width: 720,
    height: 1280,
    facingMode: "environment" // Use back camera on mobile
  };

  return (
    <div className="scanner-container">
      <div className="webcam-wrapper">
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          videoConstraints={videoConstraints}
          className="webcam-video"
          imageSmoothing={true}
        />
        
        {/* Overlay for targeting the meter */}
        <div className="overlay-guidelines">
          <div className="target-box">
             <span className="corner top-left"></span>
             <span className="corner top-right"></span>
             <span className="corner bottom-left"></span>
             <span className="corner bottom-right"></span>
          </div>
          <div className="instruction-overlay">
            <p className="instruction-text">Align meter numbers within the box</p>
          </div>
        </div>
      </div>
      
      <div className="controls">
        <button className="capture-btn" onClick={capture} aria-label="Capture Meter Reading">
          <div className="inner-circle"></div>
        </button>
      </div>
    </div>
  );
};

export default Scanner;
