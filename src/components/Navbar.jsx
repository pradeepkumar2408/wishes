import React, { useState } from 'react';
import { VolumeX, Sparkles } from 'lucide-react';
import { audioEngine } from '../utils/audioSynth';
import { fireHeartsConfetti } from '../utils/confettiHelper';

export default function Navbar({ recipientName }) {
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  const toggleMusic = () => {
    const isNowPlaying = audioEngine.toggleMute();
    setIsPlayingMusic(isNowPlaying);
  };

  const handleConfetti = () => {
    audioEngine.playSparkle();
    fireHeartsConfetti();
  };

  return (
    <nav className="navbar-fixed" aria-label="Main Navigation">
      <a href="#hero" className="navbar-brand">
        <span className="navbar-brand-heart">💖</span>
        <span>{recipientName || 'Birthday'}</span>
      </a>

      <ul className="navbar-links">
        <li><a href="#hero" className="nav-link-btn">Wishes</a></li>
        <li><a href="#memories" className="nav-link-btn">Memories</a></li>
        <li><a href="#cake" className="nav-link-btn">Make a Wish</a></li>
        <li><a href="#letter" className="nav-link-btn">Secret Letter</a></li>
        <li><a href="#reasons" className="nav-link-btn">Why You're Special</a></li>
        <li><a href="#countdown" className="nav-link-btn">Countdown</a></li>
      </ul>

      <div className="navbar-actions">
        {/* Music Player Button */}
        <button 
          onClick={toggleMusic}
          className={`nav-icon-btn ${isPlayingMusic ? 'active' : ''}`}
          title={isPlayingMusic ? "Mute Background Melody" : "Play Birthday Melody (Web Audio)"}
          aria-label="Toggle Background Music"
        >
          {isPlayingMusic ? (
            <div className="sound-wave">
              <span className="sound-bar"></span>
              <span className="sound-bar"></span>
              <span className="sound-bar"></span>
            </div>
          ) : (
            <VolumeX size={18} />
          )}
        </button>

        {/* Confetti Trigger Button */}
        <button
          onClick={handleConfetti}
          className="nav-icon-btn"
          title="Send Hearts & Confetti"
          aria-label="Send Confetti"
        >
          <Sparkles size={18} />
        </button>
      </div>
    </nav>
  );
}
