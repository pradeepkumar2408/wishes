import React, { useState } from 'react';
import { Mail, Heart, Sparkles, X, KeyRound, Lock, Send } from 'lucide-react';
import { audioEngine } from '../utils/audioSynth';
import { fireHeartsConfetti } from '../utils/confettiHelper';

export default function LetterReveal({ letterData, recipientName, senderName }) {
  const [isOpen, setIsOpen] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isShaking, setIsShaking] = useState(false);

  const targetName = (recipientName || 'asha').trim().toLowerCase();

  const handleUnsealAttempt = (e) => {
    if (e) e.preventDefault();
    const cleanInput = nameInput.trim().toLowerCase();

    // Check if entered name is 'asha' or matches the recipient's name
    if (cleanInput === 'asha' || cleanInput === targetName) {
      audioEngine.playSparkle();
      fireHeartsConfetti();
      setIsOpen(true);
      setErrorMessage('');
      setNameInput('');
    } else {
      audioEngine.playTone(220, 0.2, 'sawtooth');
      setIsShaking(true);
      setErrorMessage("Only your name can break this seal, sweetheart 💖");
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  const handleClose = (e) => {
    e.stopPropagation();
    setIsOpen(false);
    setErrorMessage('');
  };

  return (
    <section id="letter" className="section-wrapper envelope-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Mail size={16} />
            <span>Personal Letter</span>
          </div>
          <h2 className="section-title">
            A Letter <span className="cursive">Just For You</span>
          </h2>
          <p className="section-desc">
            Words written straight from the heart, sealed with a wax stamp.
          </p>
        </div>

        <div className="envelope-wrapper">
          {/* 3D Envelope */}
          <div
            className={`envelope-box ${isOpen ? 'opened' : ''}`}
            onClick={isOpen ? null : () => {
              const inputEl = document.getElementById('letter-name-input');
              if (inputEl) inputEl.focus();
            }}
            title={isOpen ? "Letter opened" : "Type your name below to unseal"}
          >
            <div className="envelope-flap-top"></div>
            <div className="envelope-pocket"></div>
            {!isOpen && (
              <div className="wax-seal">
                <Heart size={24} fill="#fef08a" color="#b91c1c" />
              </div>
            )}
          </div>

          {/* Name Input Box to Unseal */}
          {!isOpen && (
            <div className="envelope-unseal-container">
              <form
                onSubmit={handleUnsealAttempt}
                className={`envelope-input-box ${isShaking ? 'shake-animation' : ''}`}
              >
                <input
                  id="letter-name-input"
                  type="text"
                  className="envelope-input-field"
                  placeholder="Enter your name to open letter..."
                  value={nameInput}
                  onChange={(e) => {
                    setNameInput(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  autoComplete="off"
                />
                <button type="submit" className="envelope-submit-btn">
                  <Sparkles size={15} />
                  <span>Open Letter 💌</span>
                </button>
              </form>

              {errorMessage ? (
                <p className="envelope-error-text">
                  <Heart size={14} fill="#ef4444" />
                  <span>{errorMessage}</span>
                </p>
              ) : (
                <p className="envelope-prompt-text">
                  <span>Enter your name to break the wax seal</span>
                </p>
              )}
            </div>
          )}

          {/* Unfolded Letter Parchment */}
          {isOpen && (
            <div className="letter-parchment">
              <div className="letter-header">
                {letterData?.greeting || "Dearest,"} {recipientName || 'Asha'},
              </div>

              <div className="letter-content">
                {letterData?.paragraphs?.map((para, idx) => (
                  <p key={idx}>{para}</p>
                )) || (
                  <>
                    <p>
                      If I could give you one gift for your birthday, it would be the ability to see yourself through my eyes — only then would you realize how truly special and cherished you are.
                    </p>
                    <p>
                      May this year bring you closer to all your wildest dreams, accompanied by unconditional love, joyous health, and radiant peace.
                    </p>
                  </>
                )}
              </div>

              <div className="letter-signature">
                <p className="letter-signature-phrase">
                  {letterData?.signature || "Forever with love & gratitude,"}
                </p>
                <p className="letter-signature-name">
                  {senderName || letterData?.signoffName || "Yours Always ❤️"}
                </p>
              </div>

              <div className="letter-close-action">
                <button className="btn-secondary" onClick={handleClose}>
                  <X size={16} />
                  <span>Fold letter back</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
