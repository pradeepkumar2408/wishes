import React, { useState } from 'react';
import { Sparkles, Heart, PartyPopper, RotateCcw } from 'lucide-react';
import { audioEngine } from '../utils/audioSynth';
import { fireHeartsConfetti } from '../utils/confettiHelper';

export default function CelebrationBalloons({ balloons, recipientName }) {
  const [activeBalloons, setActiveBalloons] = useState(balloons);
  const [lastToast, setLastToast] = useState(null);

  const popBalloon = (balloon, e) => {
    e.stopPropagation();
    audioEngine.playPop();
    fireHeartsConfetti();
    
    setLastToast(balloon.compliment);
    setActiveBalloons(prev => prev.filter(b => b.id !== balloon.id));

    setTimeout(() => {
      setLastToast(null);
    }, 4500);
  };

  const resetBalloons = () => {
    audioEngine.playSparkle();
    setActiveBalloons(balloons);
    setLastToast(null);
  };

  return (
    <section className="section-wrapper" style={{ paddingTop: 40, paddingBottom: 60 }}>
      <div className="container">
        <div className="section-header" style={{ marginBottom: 20 }}>
          <div className="section-tag">
            <PartyPopper size={16} />
            <span>Interactive Fun</span>
          </div>
          <h2 className="section-title">
            Pop A Balloon <span className="cursive">For A Surprise</span>
          </h2>
          <p className="section-desc">
            Each balloon holds a sweet little secret meant only for {recipientName}. Tap to pop!
          </p>
        </div>

        <div className="balloons-bar-container">
          {activeBalloons.map((balloon) => (
            <div
              key={balloon.id}
              className="floating-balloon"
              onClick={(e) => popBalloon(balloon, e)}
              title="Click to pop!"
            >
              <div
                className="balloon-body"
                style={{ backgroundColor: balloon.color, color: balloon.color }}
              >
                🎈
              </div>
              <div className="balloon-string"></div>
            </div>
          ))}

          {activeBalloons.length === 0 && (
            <div style={{ textAlign: 'center', margin: '20px auto' }}>
              <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>
                🎉 You popped all the celebration balloons!
              </p>
              <button className="btn-secondary" onClick={resetBalloons}>
                <RotateCcw size={16} />
                <span>Inflate More Balloons</span>
              </button>
            </div>
          )}
        </div>

        {/* Surprise Compliment Toast */}
        {lastToast && (
          <div className="balloon-popped-toast">
            <Heart size={20} fill="var(--primary)" />
            <span>{lastToast}</span>
          </div>
        )}
      </div>
    </section>
  );
}
