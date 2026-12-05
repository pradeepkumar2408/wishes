import React from 'react';
import { Heart, Sparkles, Cake, ChevronDown } from 'lucide-react';
import { fireHeartsConfetti } from '../utils/confettiHelper';
import { audioEngine } from '../utils/audioSynth';

export default function Hero({ data }) {
  const { recipientName, nickname, hero } = data;

  const handleSparkleClick = (e) => {
    audioEngine.playSparkle();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    fireHeartsConfetti();
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        {/* Badge */}
        <div className="stagger-1">
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>{hero.badge || "Happy Birthday To The Most Amazing Soul"}</span>
          </div>
        </div>

        {/* Main Heading */}
        <div className="stagger-2">
          <h1 className="hero-heading">
            {hero.heading || "Happy Birthday,"}
            <span className="hero-recipient">{recipientName} ✨</span>
          </h1>
        </div>

        {/* Subheading */}
        <div className="stagger-3">
          <p className="hero-subtitle">
            {nickname || "My Favorite Human"}
          </p>
        </div>

        {/* Heartfelt Message */}
        <div className="stagger-4">
          <p className="hero-message">
            {hero.message || "May your day be filled with warm smiles, endless laughter, sweet surprises, and all the happiness your heart can hold. You deserve the absolute world!"}
          </p>
        </div>

        {/* CTA Group */}
        <div className="stagger-5 hero-cta-group">
          <a href="#memories" className="btn-primary">
            <Heart size={18} />
            <span>{hero.ctaButton || "✨ Step Into Our Story"}</span>
          </a>
          <a href="#cake" className="btn-secondary">
            <Cake size={18} />
            <span>{hero.secondaryButton || "🎂 Make a Wish"}</span>
          </a>
        </div>

        {/* Floating Interactive Sparkle Button */}
        <div className="stagger-5">
          <button onClick={handleSparkleClick} className="hero-sparkle-btn">
            <Sparkles size={16} />
            <span>Tap to send a shower of birthday love!</span>
          </button>
        </div>
      </div>

      {/* Mouse scroll down indicator */}
      <a href="#memories" className="scroll-indicator" aria-label="Scroll down to memories">
        <span>Scroll to explore</span>
        <div className="mouse-scroll">
          <div className="mouse-wheel"></div>
        </div>
      </a>
    </section>
  );
}
