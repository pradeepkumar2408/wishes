import React, { useState } from 'react';
import { Stars, Sparkles, Heart } from 'lucide-react';
import { audioEngine } from '../utils/audioSynth';

export default function FlipCards({ reasons, recipientName }) {
  const [flippedCards, setFlippedCards] = useState({});

  const toggleCard = (index) => {
    audioEngine.playSparkle();
    setFlippedCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <section id="reasons" className="section-wrapper">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Stars size={16} />
            <span>Treasured Qualities</span>
          </div>
          <h2 className="section-title">
            Reasons You're <span className="cursive">So Special</span>
          </h2>
          <p className="section-desc">
            A few of the countless things that make {recipientName || 'you'} so extraordinary and loved.
          </p>
        </div>

        <div className="flip-cards-grid">
          {reasons.map((item, index) => {
            const isFlipped = !!flippedCards[index];
            return (
              <div
                key={index}
                className={`flip-card-item ${isFlipped ? 'flipped' : ''}`}
                onClick={() => toggleCard(index)}
              >
                <div className="flip-card-inner">
                  {/* Front */}
                  <div className="flip-card-front">
                    <span className="flip-card-number">{item.number}</span>
                    <h3 className="flip-card-front-title">{item.title}</h3>
                    <span className="flip-card-hint">
                      <Sparkles size={14} color="var(--primary)" />
                      <span>Tap to flip card</span>
                    </span>
                  </div>

                  {/* Back */}
                  <div className="flip-card-back">
                    <p className="flip-card-back-text">{item.description}</p>
                    <Heart size={20} fill="#ffffff" style={{ marginTop: 14, opacity: 0.9 }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
