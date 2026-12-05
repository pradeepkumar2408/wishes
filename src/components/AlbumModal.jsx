import React, { useState, useEffect } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Grid,
  Maximize2,
  FolderHeart
} from 'lucide-react';
import { audioEngine } from '../utils/audioSynth';

export default function AlbumModal({ album, onClose }) {
  if (!album) return null;

  // Ensure album has a valid photos list
  const photos = (album.photos && album.photos.length > 0)
    ? album.photos
    : [{ id: 'default', url: album.image, caption: album.caption, date: album.date }];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState('showcase'); // 'showcase' | 'grid'

  const currentPhoto = photos[currentIndex] || photos[0];

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, photos.length]);

  const handleNext = () => {
    if (photos.length <= 1) return;
    audioEngine.playSparkle();
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const handlePrev = () => {
    if (photos.length <= 1) return;
    audioEngine.playSparkle();
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="album-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Top Album Header */}
        <div className="album-modal-header">
          <div className="album-header-left">
            <div className="album-badge">
              <FolderHeart size={16} />
              <span>Chapter {album.id} Album</span>
            </div>
            <h3 className="album-modal-title">{album.title}</h3>
            <div className="album-modal-meta">
              <span>{album.category || 'Special Memory'}</span>
              <span>•</span>
              <span>{photos.length} {photos.length === 1 ? 'Picture' : 'Pictures'}</span>
            </div>
          </div>

          <div className="album-header-actions">
            {/* View Mode Toggle */}
            <div className="album-view-toggle">
              <button
                className={`toggle-btn ${viewMode === 'showcase' ? 'active' : ''}`}
                onClick={() => setViewMode('showcase')}
                title="Single Photo Showcase"
              >
                <Maximize2 size={16} />
                <span>Showcase</span>
              </button>
              <button
                className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="Grid / Scrapbook View"
              >
                <Grid size={16} />
                <span>All ({photos.length})</span>
              </button>
            </div>

            {/* Close Modal */}
            <button
              className="lightbox-close-btn"
              style={{ position: 'static' }}
              onClick={onClose}
              aria-label="Close album"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* MODAL BODY */}
        <div className="album-modal-body">
          {/* VIEW 1: SINGLE PHOTO SHOWCASE MODE */}
          {viewMode === 'showcase' && (
            <div className="album-showcase-view">
              <div className="album-main-stage">
                {/* Main Photo Display */}
                <div className="album-main-img-box">
                  <img
                    src={currentPhoto.url}
                    alt={currentPhoto.caption || album.title}
                    className="album-main-img"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80';
                    }}
                  />

                  {/* Previous / Next Arrow Controls */}
                  {photos.length > 1 && (
                    <>
                      <button
                        className="album-nav-arrow arrow-prev"
                        onClick={handlePrev}
                        aria-label="Previous photo"
                      >
                        <ChevronLeft size={24} />
                      </button>
                      <button
                        className="album-nav-arrow arrow-next"
                        onClick={handleNext}
                        aria-label="Next photo"
                      >
                        <ChevronRight size={24} />
                      </button>
                    </>
                  )}

                  {/* Photo Counter Badge */}
                  <div className="album-photo-counter">
                    <span>{currentIndex + 1} / {photos.length}</span>
                  </div>
                </div>

                {/* Photo Caption & Info Box */}
                <div className="album-caption-strip">
                  <div className="album-caption-text">
                    {(currentPhoto.caption || album.caption) && (
                      <p className="album-current-caption">"{currentPhoto.caption || album.caption}"</p>
                    )}
                    {currentPhoto.date && (
                      <span className="album-current-date">
                        <Calendar size={13} style={{ display: 'inline', marginRight: 4 }} />
                        {currentPhoto.date}
                      </span>
                    )}
                  </div>
                  {album.story && (
                    <p className="album-story-note">{album.story}</p>
                  )}
                </div>
              </div>

              {/* Horizontal Thumbnail Filmstrip */}
              <div className="album-filmstrip-row">
                <div className="album-thumbnails-scroll">
                  {photos.map((item, idx) => (
                    <button
                      key={item.id || idx}
                      className={`album-thumb-item ${idx === currentIndex ? 'active' : ''}`}
                      onClick={() => {
                        audioEngine.playSparkle();
                        setCurrentIndex(idx);
                      }}
                    >
                      <img src={item.url} alt="" className="album-thumb-img" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* VIEW 2: ALL PHOTOS GRID MODE (SCRAPBOOK) */}
          {viewMode === 'grid' && (
            <div className="album-grid-view">
              <div className="album-grid-cards">
                {photos.map((item, idx) => (
                  <div
                    key={item.id || idx}
                    className="album-grid-card"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setViewMode('showcase');
                    }}
                  >
                    <div className="album-grid-img-wrap">
                      <img src={item.url} alt="" className="album-grid-img" />
                    </div>
                    <div className="album-grid-info">
                      <p className="album-grid-caption">"{item.caption || 'Memory'}"</p>
                      {item.date && <span className="album-grid-date">{item.date}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
