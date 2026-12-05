import React from 'react';
import { Heart, Sparkles, Send } from 'lucide-react';
import { fireContinuousFireworks } from '../utils/confettiHelper';
import { audioEngine } from '../utils/audioSynth';

export default function Footer({ recipientName, senderName }) {
  const handleFireworks = () => {
    audioEngine.playSparkle();
    fireContinuousFireworks(4000);
  };

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-content">
          <p className="footer-memory-note">
            "I may disappear someday, but this website will remain as a little memory of me. ❤️"
          </p>

          <div className="footer-heart-symbol">💖</div>
          
          <h2 className="footer-quote">
            "You are loved more than all the stars in the night sky."
          </h2>

          <p className="footer-signature">
            — {senderName || "With All My Love ❤️"}
          </p>

          <div className="footer-fireworks-btn">
            <button className="btn-primary" onClick={handleFireworks}>
              <Sparkles size={18} />
              <span>Launch Grand Birthday Fireworks 🎆</span>
            </button>
          </div>

          <div className="footer-bottom-bar" style={{ justifyContent: 'center' }}>
            <span>Crafted with love for asha by pradeep</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
