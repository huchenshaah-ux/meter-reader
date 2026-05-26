import React, { useState } from 'react';
import Scanner from './components/Scanner';
import ResultConfirmation from './components/ResultConfirmation';
import { Camera, ClipboardList } from 'lucide-react';

function App() {
  const [capturedImage, setCapturedImage] = useState(null);
  const [entries, setEntries] = useState([]);

  const handleCapture = (imageSrc) => {
    setCapturedImage(imageSrc);
  };

  const handleRetake = () => {
    setCapturedImage(null);
  };

  const handleConfirm = (reading) => {
    const newEntry = {
      id: Date.now(),
      reading,
      timestamp: new Date().toLocaleString()
    };
    setEntries([newEntry, ...entries]);
    setCapturedImage(null);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo">
          <Camera className="brand-icon" size={28} />
          <h1>MeterScan</h1>
        </div>
      </header>

      <main className="app-main">
        {!capturedImage ? (
          <Scanner onCapture={handleCapture} />
        ) : (
          <ResultConfirmation 
            imageSrc={capturedImage} 
            onRetake={handleRetake}
            onConfirm={handleConfirm}
          />
        )}

        {/* Display recent entries */}
        {!capturedImage && entries.length > 0 && (
          <div className="history-panel">
            <h2 className="history-title">
              <ClipboardList size={20} className="icon-left"/> Recent Readings
            </h2>
            <ul className="entry-list">
              {entries.map(entry => (
                <li key={entry.id} className="entry-item">
                  <span className="entry-value">{entry.reading}</span>
                  <span className="entry-time">{entry.timestamp}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
