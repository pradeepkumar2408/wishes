import React, { useState, useEffect } from 'react';

export default function LoadingScreen({ recipientName }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`loading-screen ${!isLoading ? 'fade-out' : ''}`}>
      <div className="loading-heart">💖</div>
      <h1 className="loading-title">For {recipientName || 'You'}</h1>
      <p className="loading-sub">Unwrapping your birthday surprise...</p>
      <div className="loading-bar-wrapper">
        <div className="loading-bar-inner"></div>
      </div>
    </div>
  );
}
