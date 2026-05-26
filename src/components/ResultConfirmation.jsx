import React, { useState, useEffect } from 'react';
import { performOCR } from '../utils/ocr';
import { Check, Edit2, RotateCcw } from 'lucide-react';

const ResultConfirmation = ({ imageSrc, onRetake, onConfirm }) => {
  const [reading, setReading] = useState('');
  const [isProcessing, setIsProcessing] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    let isMounted = true;
    
    const processImage = async () => {
      try {
        const result = await performOCR(imageSrc, (p) => {
          if (isMounted) setProgress(p * 100);
        });
        if (isMounted) {
          // Remove newlines or random characters if needed, but we used a whitelist
          setReading(result);
          setIsProcessing(false);
        }
      } catch (err) {
        console.error("OCR Error", err);
        if (isMounted) {
          setIsProcessing(false);
          setReading('');
        }
      }
    };

    if (imageSrc) {
        processImage();
    }

    return () => {
      isMounted = false;
    };
  }, [imageSrc]);

  return (
    <div className="result-container">
      <div className="image-preview-wrapper">
        <img src={imageSrc} alt="Captured Meter" className="preview-image" />
        
        {isProcessing && (
          <div className="processing-overlay">
             <div className="loader"></div>
             <p>Scanning... {Math.round(progress)}%</p>
          </div>
        )}
      </div>

      <div className="result-panel">
        <h2 className="panel-title">Detected Reading</h2>
        
        <div className="reading-display">
          {!isEditing ? (
            <div className="reading-value-group">
              <span className="reading-value">{isProcessing ? '---' : (reading || 'No reading detected')}</span>
              {!isProcessing && (
                  <button 
                    className="icon-btn edit-btn" 
                    onClick={() => setIsEditing(true)}
                    disabled={isProcessing}
                    aria-label="Edit Reading"
                  >
                    <Edit2 size={20} />
                  </button>
              )}
            </div>
          ) : (
            <div className="reading-edit-group">
              <input 
                type="text" 
                className="reading-input"
                value={reading} 
                onChange={(e) => setReading(e.target.value)} 
                autoFocus
              />
              <button 
                className="icon-btn save-btn" 
                onClick={() => setIsEditing(false)}
                aria-label="Save Edit"
              >
                <Check size={20} />
              </button>
            </div>
          )}
        </div>

        <div className="action-buttons">
          <button className="btn btn-secondary" onClick={onRetake}>
            <RotateCcw size={18} className="icon-left" /> Retake
          </button>
          <button 
            className="btn btn-primary" 
            onClick={() => onConfirm(reading)}
            disabled={isProcessing}
          >
            <Check size={18} className="icon-left" /> Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultConfirmation;
