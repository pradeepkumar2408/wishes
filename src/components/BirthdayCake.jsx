import React, { useState } from 'react';
import { Cake, Sparkles, Wind, RotateCcw } from 'lucide-react';
import { audioEngine } from '../utils/audioSynth';
import { fireCandleWishConfetti } from '../utils/confettiHelper';

export default function BirthdayCake({ cakeData, recipientName }) {
  // 5 candles on the cake
  const [candles, setCandles] = useState([
    { id: 1, lit: true },
    { id: 2, lit: true },
    { id: 3, lit: true },
    { id: 4, lit: true },
    { id: 5, lit: true },
  ]);
  const [wishMade, setWishMade] = useState(false);

  const toggleSingleCandle = (id) => {
    audioEngine.playSparkle();
    setCandles(prev => {
      const updated = prev.map(c => c.id === id ? { ...c, lit: !c.lit } : c);
      const allBlown = updated.every(c => !c.lit);
      if (allBlown) {
        triggerWishCelebration();
      }
      return updated;
    });
  };

  const blowAllCandles = () => {
    audioEngine.playBlowCandle();
    setCandles(prev => prev.map(c => ({ ...c, lit: false })));
    triggerWishCelebration();
  };

  const relightCandles = () => {
    audioEngine.playSparkle();
    setCandles(prev => prev.map(c => ({ ...c, lit: true })));
    setWishMade(false);
  };

  const triggerWishCelebration = () => {
    setWishMade(true);
    fireCandleWishConfetti(0.5, 0.45);
  };

  const allOut = candles.every(c => !c.lit);

  return (
    <section id="cake" className="section-wrapper cake-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Cake size={16} />
            <span>Make A Wish</span>
          </div>
          <h2 className="section-title">
            Blow Out The <span className="cursive">Candles</span>
          </h2>
          <p className="section-desc">
            Close your eyes, make the deepest wish in your heart, and blow out the candles!
          </p>
        </div>

        <div className="cake-stage">
          {/* Cake 3D Assembly */}
          <div className="cake-container">
            {/* Candles Row */}
            <div className="candles-container">
              {candles.map((candle) => (
                <div
                  key={candle.id}
                  className="candle"
                  onClick={() => toggleSingleCandle(candle.id)}
                  title={candle.lit ? "Click to extinguish" : "Click to relight"}
                >
                  <div className="candle-wick"></div>
                  {candle.lit ? (
                    <div className="flame"></div>
                  ) : (
                    <div className="smoke-puff"></div>
                  )}
                </div>
              ))}
            </div>

            {/* Top Layer */}
            <div className="cake-layer-top">
              <div className="frosting-drips"></div>
            </div>

            {/* Bottom Layer */}
            <div className="cake-layer-bottom">
              <div className="frosting-drips"></div>
            </div>

            {/* Plate */}
            <div className="cake-plate"></div>
          </div>

          {/* Interactive Wish Banner */}
          <div className="wish-card">
            {!wishMade ? (
              <>
                <p className="wish-instructions">
                  {allOut
                    ? "✨ All candles blown! Your wish is on its way!"
                    : "Tap any candle individually or click below to blow them all at once:"}
                </p>
                <div className="blow-btn-group">
                  <button className="btn-primary" onClick={blowAllCandles}>
                    <Wind size={18} />
                    <span>Blow Out Candles</span>
                  </button>
                </div>
              </>
            ) : (
              <div>
                <div className="wish-success-box">
                  ✨ Happy Birthday {recipientName}! ✨
                  <div style={{ fontSize: '1rem', marginTop: 6, fontWeight: 500, fontFamily: 'var(--font-body)' }}>
                    {cakeData?.wishMadeText || "Your wish has been cast into the universe! May every second of this year bring you closer to all your dreams."}
                  </div>
                </div>
                <div className="blow-btn-group">
                  <button className="btn-secondary" onClick={relightCandles}>
                    <RotateCcw size={16} />
                    <span>Relight Candles</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
