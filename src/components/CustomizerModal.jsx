import React, { useState } from 'react';
import { X, Check, RotateCcw, Palette, Sparkles } from 'lucide-react';
import { initialBirthdayData } from '../data/birthdayData';

export default function CustomizerModal({ isOpen, onClose, data, onSave }) {
  const [formData, setFormData] = useState(data);

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleHeroChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      hero: {
        ...prev.hero,
        [field]: value
      }
    }));
  };

  const handleLetterChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      letter: {
        ...prev.letter,
        [field]: value
      }
    }));
  };

  const handleThemeSelect = (themeKey) => {
    setFormData(prev => ({
      ...prev,
      theme: themeKey
    }));
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  const handleReset = () => {
    setFormData(initialBirthdayData);
  };

  const themes = [
    { id: 'rose', name: 'Rose Gold', color: '#ff4d79' },
    { id: 'lavender', name: 'Lavender Dream', color: '#8b5cf6' },
    { id: 'peach', name: 'Sunset Peach', color: '#f97316' },
    { id: 'midnight', name: 'Midnight Galaxy', color: '#0f1123' }
  ];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="customizer-modal-card" onClick={e => e.stopPropagation()}>
        <div className="customizer-header">
          <h3 className="customizer-title">
            <Sparkles size={22} color="var(--primary)" />
            <span>Personalize This Birthday Site</span>
          </h3>
          <button
            onClick={onClose}
            className="nav-icon-btn"
            aria-label="Close customizer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Theme Palette Chooser */}
        <div className="form-group">
          <label className="form-label">
            <Palette size={14} style={{ display: 'inline', marginRight: 4 }} />
            Color Palette Theme
          </label>
          <div className="theme-selector-grid">
            {themes.map(t => (
              <button
                key={t.id}
                type="button"
                className={`theme-btn ${formData.theme === t.id ? 'active' : ''}`}
                onClick={() => handleThemeSelect(t.id)}
              >
                <div className="theme-preview-dot" style={{ backgroundColor: t.color }}></div>
                <span>{t.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Basic Info */}
        <div className="form-group">
          <label className="form-label">Birthday Person's Name / Nickname</label>
          <input
            type="text"
            className="form-input"
            value={formData.recipientName}
            onChange={e => handleChange('recipientName', e.target.value)}
            placeholder="e.g. Sarah, Emma, My Love"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Heartfelt Greeting Subtitle</label>
          <input
            type="text"
            className="form-input"
            value={formData.nickname}
            onChange={e => handleChange('nickname', e.target.value)}
            placeholder="e.g. My Favorite Human ✨"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Birthday Date (YYYY-MM-DD for Countdown)</label>
          <input
            type="date"
            className="form-input"
            value={formData.birthdayDate}
            onChange={e => handleChange('birthdayDate', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Hero Welcome Message</label>
          <textarea
            rows={3}
            className="form-textarea"
            value={formData.hero.message}
            onChange={e => handleHeroChange('message', e.target.value)}
          />
        </div>

        {/* Secret Vault Password & Hint */}
        <div className="form-group">
          <label className="form-label">Secret Memories Vault Password</label>
          <input
            type="text"
            className="form-input"
            value={formData.vaultSecurity?.password || 'love'}
            onChange={e => setFormData(prev => ({
              ...prev,
              vaultSecurity: {
                ...prev.vaultSecurity,
                password: e.target.value
              }
            }))}
            placeholder="e.g. love, 2026, princess"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password Hint for Her</label>
          <input
            type="text"
            className="form-input"
            value={formData.vaultSecurity?.hint || ''}
            onChange={e => setFormData(prev => ({
              ...prev,
              vaultSecurity: {
                ...prev.vaultSecurity,
                hint: e.target.value
              }
            }))}
            placeholder="e.g. Our anniversary date, or what I tell you every night ❤️"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Sender Signature / Your Name</label>
          <input
            type="text"
            className="form-input"
            value={formData.senderName}
            onChange={e => handleChange('senderName', e.target.value)}
            placeholder="e.g. Yours Always, Alex ❤️"
          />
        </div>

        <div className="form-actions">
          <button className="btn-secondary" onClick={handleReset} type="button">
            <RotateCcw size={16} />
            <span>Reset Defaults</span>
          </button>
          <button className="btn-primary" onClick={handleSave} type="button">
            <Check size={16} />
            <span>Save & Apply</span>
          </button>
        </div>
      </div>
    </div>
  );
}
