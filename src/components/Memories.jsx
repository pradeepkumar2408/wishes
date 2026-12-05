import React, { useState, useEffect, useRef } from 'react';
import {
  Camera,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Heart,
  Calendar,
  Lock,
  KeyRound,
  Sparkles,
  HelpCircle,
  Tag,
  BookOpen,
  FolderHeart,
  PlusCircle,
  Plus
} from 'lucide-react';
import { audioEngine } from '../utils/audioSynth';
import { fireHeartsConfetti } from '../utils/confettiHelper';
import AlbumModal from './AlbumModal';

export default function Memories({ memories, vaultSecurity, recipientName }) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  // Active Album being viewed/edited
  const [activeAlbum, setActiveAlbum] = useState(null);
  const [visibleRows, setVisibleRows] = useState({});

  const rowRefs = useRef([]);

  const targetPassword = vaultSecurity?.password || 'pradeep';
  const hintText = vaultSecurity?.hint || "try this website's host name";

  // IntersectionObserver for scroll-triggered entrance animations
  useEffect(() => {
    if (!isUnlocked) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = entry.target.getAttribute('data-index');
            setVisibleRows((prev) => ({ ...prev, [index]: true }));
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    rowRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isUnlocked, memories]);

  const handleOpenPasswordModal = () => {
    audioEngine.playSparkle();
    setIsModalOpen(true);
    setErrorMessage('');
  };

  const handleUnlockAttempt = (e) => {
    if (e) e.preventDefault();
    const cleanInput = passwordInput.trim().toLowerCase();
    const cleanTarget = targetPassword.trim().toLowerCase();

    if (cleanInput === cleanTarget) {
      audioEngine.playSparkle();
      fireHeartsConfetti();
      setIsUnlocked(true);
      setIsModalOpen(false);
      setPasswordInput('');
      setErrorMessage('');
    } else {
      audioEngine.playTone(200, 0.2, 'sawtooth');
      setIsShaking(true);
      setErrorMessage("Oops! That's not the secret word, sweetheart 💖");
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  const handleRelock = () => {
    audioEngine.playSparkle();
    setIsUnlocked(false);
    setShowHint(false);
    setVisibleRows({});
  };

  // Open album modal
  const handleOpenAlbum = (memory) => {
    audioEngine.playSparkle();
    setActiveAlbum(memory);
  };

  const milestoneIcons = ['🌸', '✨', '💖', '📸', '🥂', '👑', '💫', '🌷'];

  return (
    <section id="memories" className="section-wrapper">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            {isUnlocked ? <BookOpen size={16} /> : <Lock size={16} />}
            <span>{isUnlocked ? "A Journey Through Time" : "Secret Memory Vault"}</span>
          </div>
          <h2 className="section-title">
            Our Story <span className="cursive">{isUnlocked ? "Chapter By Chapter" : "Is Locked"}</span>
          </h2>
          <p className="section-desc">
            {isUnlocked
              ? "Scroll down to journey through our most beautiful memories together. Click any picture to open its album!"
              : `A secret collection of cherished memories has been safely preserved for ${recipientName || 'you'}.`}
          </p>
        </div>

        {/* LOCKED STATE VIEW */}
        {!isUnlocked && (
          <div className="vault-locked-card">
            <div className="vault-lock-icon-wrap">
              <Lock size={42} />
            </div>
            <h3 className="vault-locked-title">Protected with Love 🔒</h3>
            <p className="vault-locked-desc">
              Only {recipientName || 'the birthday queen'} holds the key to unlock this treasure box of our favorite moments together.
            </p>
            <button className="btn-primary" onClick={handleOpenPasswordModal}>
              <KeyRound size={18} />
              <span>Click To Enter Passcode & Unlock</span>
            </button>
          </div>
        )}

        {/* UNLOCKED ONE-AFTER-ANOTHER STORYBOOK TIMELINE */}
        {isUnlocked && (
          <div style={{ animation: 'fadeUp 0.6s ease' }}>
            <div className="vault-unlocked-status-bar">
              <span>✨ Memory Vault Unlocked with Love • Click any photo to open its album</span>
              <button className="relock-btn" onClick={handleRelock} title="Lock gallery again">
                <Lock size={14} />
                <span>Lock Vault</span>
              </button>
            </div>

            <div className="timeline-storybook-container">
              {/* Central Glowing Spine */}
              <div className="timeline-vertical-spine"></div>

              {/* Memory Story Rows (One After Another) */}
              {memories.map((item, index) => {
                const isEven = index % 2 === 0;
                const isRevealed = !!visibleRows[index];
                const directionClass = isEven ? 'row-normal slide-left' : 'row-reverse slide-right';
                const icon = milestoneIcons[index % milestoneIcons.length];

                const photosList = (item.photos && item.photos.length > 0)
                  ? item.photos
                  : [{ id: 'default', url: item.image, caption: item.caption, date: item.date }];
                const photosCount = photosList.length;

                return (
                  <div
                    key={item.id}
                    data-index={index}
                    ref={(el) => (rowRefs.current[index] = el)}
                    className={`timeline-story-row ${directionClass} ${isRevealed ? 'in-view' : ''}`}
                  >
                    {/* Center Milestone Node */}
                    <div className="timeline-center-node" title={`Chapter ${index + 1}`}>
                      {icon}
                    </div>

                    {/* Photo Column - Click to Open Album */}
                    <div className="timeline-photo-col">
                      <div
                        className="timeline-polaroid-frame is-album"
                        onClick={() => handleOpenAlbum(item)}
                        title="Click to open this photo album"
                      >
                        <div className="timeline-img-holder">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="timeline-img"
                            loading="lazy"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src =
                                'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80';
                            }}
                          />
                          {item.date && (
                            <span className="timeline-date-chip">
                              <Calendar size={13} />
                              {item.date}
                            </span>
                          )}

                          {/* Album Badge */}
                          <span className="timeline-album-chip">
                            <FolderHeart size={13} className="chip-icon" />
                            <span>Album • {photosCount} {photosCount === 1 ? 'Photo' : 'Photos'}</span>
                          </span>
                        </div>

                        <div className="timeline-card-hint">
                          <Maximize2 size={13} />
                          <span>Tap to open album</span>
                        </div>
                      </div>
                    </div>

                    {/* Story Narrative Column */}
                    <div className="timeline-story-col">
                      <div className="story-chapter-number">
                        Chapter 0{index + 1} • {item.category || 'Cherished Moment'}
                      </div>
                      <h3 className="story-heading">{item.title}</h3>
                      {item.caption && (
                        <p className="story-quote">"{item.caption}"</p>
                      )}
                      {item.story && (
                        <p className="story-narrative-text">{item.story}</p>
                      )}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                        <div className="story-tag-badge">
                          <Tag size={12} />
                          <span>{item.category || 'Memory'}</span>
                        </div>
                        <button
                          className="btn-secondary"
                          style={{ padding: '6px 14px', fontSize: '0.82rem', borderRadius: 'var(--radius-full)' }}
                          onClick={() => handleOpenAlbum(item)}
                        >
                          <FolderHeart size={14} color="var(--primary)" />
                          <span>View Album ({photosCount})</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* PASSWORD PROMPT MODAL */}
      {isModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <div
            className={`password-modal-card ${isShaking ? 'shake-animation' : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="lightbox-close-btn"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="vault-lock-icon-wrap" style={{ width: 68, height: 68, marginBottom: 16 }}>
              <KeyRound size={30} />
            </div>

            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', marginBottom: 6 }}>
              Secret Password Required 🔑
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              Enter the passcode to reveal our memories gallery
            </p>

            <form onSubmit={handleUnlockAttempt} className="password-input-group">
              <div className="password-input-wrapper">
                <KeyRound size={18} className="password-input-icon" />
                <input
                  type="text"
                  className="password-field"
                  placeholder="Enter secret word..."
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  autoFocus
                />
              </div>

              {errorMessage && (
                <p className="password-error-msg">{errorMessage}</p>
              )}

              <div style={{ marginTop: 20, display: 'flex', gap: 10, justifyContent: 'center' }}>
                <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                  <Sparkles size={18} />
                  <span>Unlock Memories</span>
                </button>
              </div>
            </form>

            <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: 14 }}>
              <button
                type="button"
                onClick={() => setShowHint(!showHint)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--primary)',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <HelpCircle size={15} />
                <span>{showHint ? 'Hide hint' : 'Need a hint? 💡'}</span>
              </button>

              {showHint && (
                <div className="password-hint-box">
                  <strong>Hint:</strong> {hintText}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* FULL INTERACTIVE ALBUM MODAL */}
      {activeAlbum && (
        <AlbumModal
          album={activeAlbum}
          onClose={() => setActiveAlbum(null)}
        />
      )}
    </section>
  );
}
