import React from 'react';
import './index.css';

function App() {
  const files = ['sample1.pdf', 'sample2.pdf', 'sample3.pdf'];
  const backendUrl = 'http://localhost:5000/files';

  return (
    <div className="app-container">
      <div className="glass-panel">
        <h1>Document Library</h1>
        <p>Access and download your files from the server</p>
        
        <div className="file-list">
          {files.map((file, index) => (
            <div className="file-card" key={index}>
              <div className="file-icon">📄</div>
              <div className="file-info">
                <h3>{file}</h3>
                <span className="file-type">PDF Document</span>
              </div>
              <div className="file-actions">
                <a href={`${backendUrl}/${file}`} target="_blank" rel="noopener noreferrer" className="btn view-btn">View</a>
                <a href={`${backendUrl}/${file}`} download className="btn download-btn">Download</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
