import React, { useState } from 'react';
import './SettingsView.scss';

const SettingsView = () => {
  const [profile, setProfile] = useState({
    fullName: 'Sarah Jenkins',
    email: 'sarah.j@frontend.dev',
    phone: '+375 (29) 123-45-67',
    location: 'Minsk, Belarus',
    bio: 'Frontend Developer & UI Specialist. Managing digital assets and ecosystem nodes.',
  });

  const [security, setSecurity] = useState({
    twoFactor: true,
    emailNotifications: false,
  });

  const [isSaving, setIsSaving] = useState(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggleChange = (name) => {
    setSecurity((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSaving(true);
    setShowSuccessAlert(false);

    setTimeout(() => {
      setIsSaving(false);
      setShowSuccessAlert(true);
      setTimeout(() => setShowSuccessAlert(false), 3000);
    }, 1000);
  };

  return (
    <div className="settings-view">
      {/* Шапка кабинета */}
      <div className="settings-view__header">
        <h1 className="settings-view__title">Personal Account</h1>
        <p className="settings-view__subtitle">Manage your profile settings, security preferences, and digital identity.</p>
      </div>

      {/* Уведомление об успешном сохранении */}
      {showSuccessAlert && (
        <div className="success-alert">
          <span>✨ Changes saved successfully! Your profile has been updated.</span>
        </div>
      )}

      <div className="settings-grid">
        
        {/* ЛЕВАЯ КОЛОНКА: КАРТОЧКА ПРОФИЛЯ */}
        <div className="settings-card profile-card">
          <div className="profile-card__avatar-wrapper">
            <div className="profile-card__avatar">SJ</div>
            <button className="profile-card__upload-btn">📸 Change</button>
          </div>
          <h2 className="profile-card__name">{profile.fullName}</h2>
          <span className="profile-card__role">Verified Member</span>
          <div className="profile-card__badge">Account Level: Tier 2</div>
          
          <div className="profile-card__info-list">
            <div className="info-item">
              <span className="info-item__label">Status</span>
              <span className="info-item__value info-item__value--active">● Active</span>
            </div>
            <div className="info-item">
              <span className="info-item__label">Registered</span>
              <span className="info-item__value">Jan 12, 2026</span>
            </div>
          </div>
        </div>

        {/* ПРАВАЯ КОЛОНКА: ФОРМЫ НАСТРОЕК */}
        <div className="settings-main-content">
          
          {/* ФОРМА РЕДАКТИРОВАНИЯ ДАННЫХ */}
          <form onSubmit={handleSubmit} className="settings-card">
            <h3 className="settings-card__title">Profile Information</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  name="fullName" 
                  value={profile.fullName} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  value={profile.email} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input 
                  type="text" 
                  name="phone" 
                  value={profile.phone} 
                  onChange={handleInputChange} 
                />
              </div>

              <div className="form-group">
                <label>Location</label>
                <input 
                  type="text" 
                  name="location" 
                  value={profile.location} 
                  onChange={handleInputChange} 
                />
              </div>

              <div className="form-group form-group--fullwidth">
                <label>Bio / Description</label>
                <textarea 
                  name="bio" 
                  rows="3" 
                  value={profile.bio} 
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <button type="submit" className="save-btn" disabled={isSaving}>
              {isSaving ? 'Saving Changes...' : 'Save Changes'}
            </button>
          </form>

          {/* БЛОК БЕЗОПАСНОСТИ И ТОГГЛОВ */}
          <div className="settings-card security-section">
            <h3 className="settings-card__title">Security & Preferences</h3>
            
            <div className="toggle-list">
              {/* Тоггл 1: Двухфакторка */}
              <div className="toggle-item">
                <div className="toggle-item__text">
                  <h4>Two-Factor Authentication (2FA)</h4>
                  <p>Secure your transactions and account changes with an extra security layer.</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={security.twoFactor} 
                    onChange={() => handleToggleChange('twoFactor')} 
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              {/* Тоггл 2: Уведомления */}
              <div className="toggle-item">
                <div className="toggle-item__text">
                  <h4>Email Notifications</h4>
                  <p>Receive instant digital statements and activity alerts to your primary email.</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={security.emailNotifications} 
                    onChange={() => handleToggleChange('emailNotifications')} 
                  />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SettingsView;