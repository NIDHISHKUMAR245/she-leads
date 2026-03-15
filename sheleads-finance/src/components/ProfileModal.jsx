import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Camera,
  User,
  Mail,
  MapPin,
  Sparkles,
  Trophy,
  Star,
  Crown,
  Edit3,
  Check,
  Palette,
  LogOut,
} from 'lucide-react';
import './ProfileModal.css';

const avatarStyles = [
  { id: 'default', bg: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)', icon: '👩' },
  { id: 'ninja', bg: 'linear-gradient(135deg, #1F2937 0%, #4B5563 100%)', icon: '🥷' },
  { id: 'princess', bg: 'linear-gradient(135deg, #EC4899 0%, #F472B6 100%)', icon: '👸' },
  { id: 'superhero', bg: 'linear-gradient(135deg, #EF4444 0%, #F59E0B 100%)', icon: '🦸‍♀️' },
  { id: 'wizard', bg: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)', icon: '🧙‍♀️' },
  { id: 'astronaut', bg: 'linear-gradient(135deg, #0EA5E9 0%, #6366F1 100%)', icon: '👩‍🚀' },
  { id: 'artist', bg: 'linear-gradient(135deg, #F59E0B 0%, #EC4899 100%)', icon: '👩‍🎨' },
  { id: 'scientist', bg: 'linear-gradient(135deg, #10B981 0%, #0EA5E9 100%)', icon: '👩‍🔬' },
];

const skinColors = ['#FFDAB9', '#F5D0C5', '#D4A574', '#C68642', '#8D5524', '#5C3317'];
const hairColors = ['#090806', '#2C222B', '#71635A', '#B7A69E', '#D6C4C2', '#CABFB1', '#A55728', '#B55239'];
const outfitColors = ['#8B5CF6', '#EC4899', '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#6366F1', '#14B8A6'];

export default function ProfileModal({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    username: localStorage.getItem('username') || 'User',
    email: localStorage.getItem('userEmail') || '',
    city: localStorage.getItem('userCity') || '',
    status: localStorage.getItem('userStatus') || '',
    avatar: localStorage.getItem('userAvatar') || 'default',
    avatarPhoto: localStorage.getItem('userAvatarPhoto') || '',
    skinColor: localStorage.getItem('skinColor') || skinColors[1],
    hairColor: localStorage.getItem('hairColor') || hairColors[0],
    outfitColor: localStorage.getItem('outfitColor') || outfitColors[0],
  });

  const handleSave = () => {
    localStorage.setItem('username', profile.username);
    localStorage.setItem('userEmail', profile.email);
    localStorage.setItem('userCity', profile.city);
    localStorage.setItem('userAvatar', profile.avatar);
    localStorage.setItem('skinColor', profile.skinColor);
    localStorage.setItem('hairColor', profile.hairColor);
    localStorage.setItem('outfitColor', profile.outfitColor);
    if (profile.avatarPhoto) {
      localStorage.setItem('userAvatarPhoto', profile.avatarPhoto);
    }
    setIsEditing(false);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile({ ...profile, avatarPhoto: reader.result, avatar: 'photo' });
      };
      reader.readAsDataURL(file);
    }
  };

  const getStatusLabel = (status) => {
    const statuses = {
      student: '📚 Student',
      college: '🎓 College Student',
      single: '💫 Single',
      married: '💍 Married',
      working: '💼 Working Professional',
      homemaker: '🏠 Homemaker',
    };
    return statuses[status] || status;
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userStatus');
    localStorage.removeItem('userAvatar');
    localStorage.removeItem('userAvatarPhoto');
    localStorage.removeItem('userCity');
    localStorage.removeItem('user');
    onClose();
    navigate('/');
  };

  const selectedAvatarStyle = avatarStyles.find(a => a.id === profile.avatar) || avatarStyles[0];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="profile-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="profile-modal"
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="profile-modal-header">
            <div className="profile-header-bg">
              <div className="header-particles">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="header-particle"
                    animate={{
                      y: [0, -30, 0],
                      opacity: [0.3, 1, 0.3],
                      scale: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 2 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }}
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                  />
                ))}
              </div>
            </div>
            
            <button className="close-modal-btn" onClick={onClose}>
              <X size={24} />
            </button>
            
            {/* Avatar Section */}
            <div className="profile-avatar-section">
              <motion.div 
                className="profile-avatar-container"
                whileHover={{ scale: 1.05 }}
              >
                <div 
                  className="profile-avatar-large"
                  style={{ background: profile.avatar === 'photo' ? 'none' : selectedAvatarStyle.bg }}
                >
                  {profile.avatar === 'photo' && profile.avatarPhoto ? (
                    <img src={profile.avatarPhoto} alt="Profile" />
                  ) : (
                    <span className="avatar-emoji">{selectedAvatarStyle.icon}</span>
                  )}
                  
                  {/* Animated ring */}
                  <motion.div 
                    className="avatar-ring"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                  />
                  <motion.div 
                    className="avatar-ring ring-2"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                  />
                </div>
                
                <label className="avatar-upload-btn">
                  <Camera size={16} />
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} hidden />
                </label>
                
                {/* Level badge */}
                <div className="profile-level-badge">
                  <Crown size={12} />
                  <span>Lvl 5</span>
                </div>
              </motion.div>
              
              <h2 className="profile-name">{profile.username}</h2>
              <p className="profile-status-badge">{getStatusLabel(profile.status)}</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="profile-tabs">
            <button 
              className={`profile-tab ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <User size={18} />
              Profile
            </button>
            <button 
              className={`profile-tab ${activeTab === 'avatar' ? 'active' : ''}`}
              onClick={() => setActiveTab('avatar')}
            >
              <Palette size={18} />
              Avatar
            </button>
            <button 
              className={`profile-tab ${activeTab === 'stats' ? 'active' : ''}`}
              onClick={() => setActiveTab('stats')}
            >
              <Trophy size={18} />
              Stats
            </button>
          </div>

          {/* Content */}
          <div className="profile-modal-content">
            <AnimatePresence mode="wait">
              {activeTab === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="profile-info-section"
                >
                  <div className="profile-info-card">
                    <div className="info-row">
                      <User size={20} />
                      <div className="info-content">
                        <span className="info-label">Username</span>
                        {isEditing ? (
                          <input
                            type="text"
                            value={profile.username}
                            onChange={(e) => setProfile({ ...profile, username: e.target.value })}
                            className="info-input"
                          />
                        ) : (
                          <span className="info-value">{profile.username}</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="info-row">
                      <Mail size={20} />
                      <div className="info-content">
                        <span className="info-label">Email</span>
                        {isEditing ? (
                          <input
                            type="email"
                            value={profile.email}
                            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                            className="info-input"
                          />
                        ) : (
                          <span className="info-value">{profile.email || 'Not set'}</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="info-row">
                      <MapPin size={20} />
                      <div className="info-content">
                        <span className="info-label">City</span>
                        {isEditing ? (
                          <input
                            type="text"
                            value={profile.city}
                            onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                            className="info-input"
                          />
                        ) : (
                          <span className="info-value">{profile.city || 'Not set'}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="profile-actions">
                    {isEditing ? (
                      <>
                        <button className="profile-btn secondary" onClick={() => setIsEditing(false)}>
                          Cancel
                        </button>
                        <button className="profile-btn primary" onClick={handleSave}>
                          <Check size={18} />
                          Save Changes
                        </button>
                      </>
                    ) : (
                      <button className="profile-btn primary" onClick={() => setIsEditing(true)}>
                        <Edit3 size={18} />
                        Edit Profile
                      </button>
                    )}
                  </div>

                  <div className="profile-logout">
                    <button className="profile-btn logout" onClick={handleLogout}>
                      <LogOut size={18} />
                      Logout
                    </button>
                  </div>
                </motion.div>
              )}

              {activeTab === 'avatar' && (
                <motion.div
                  key="avatar"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="avatar-customization"
                >
                  <h3 className="customization-title">Choose Your Avatar</h3>
                  <div className="avatar-grid">
                    {avatarStyles.map((style) => (
                      <motion.div
                        key={style.id}
                        className={`avatar-option ${profile.avatar === style.id ? 'selected' : ''}`}
                        onClick={() => setProfile({ ...profile, avatar: style.id })}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        style={{ background: style.bg }}
                      >
                        <span>{style.icon}</span>
                        {profile.avatar === style.id && (
                          <motion.div 
                            className="option-check"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                          >
                            <Check size={14} />
                          </motion.div>
                        )}
                      </motion.div>
                    ))}
                  </div>

                  <h3 className="customization-title">Or Upload Photo</h3>
                  <label className="photo-upload-area">
                    <Camera size={32} />
                    <span>Click to upload your photo</span>
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} hidden />
                  </label>

                  <button className="profile-btn primary full-width" onClick={handleSave}>
                    <Sparkles size={18} />
                    Save Avatar
                  </button>
                </motion.div>
              )}

              {activeTab === 'stats' && (
                <motion.div
                  key="stats"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="stats-section"
                >
                  <div className="stats-grid">
                    <motion.div 
                      className="stat-card"
                      whileHover={{ scale: 1.02, y: -5 }}
                    >
                      <div className="stat-icon">🏆</div>
                      <div className="stat-value">5</div>
                      <div className="stat-label">Level</div>
                      <motion.div 
                        className="stat-glow"
                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </motion.div>
                    
                    <motion.div 
                      className="stat-card"
                      whileHover={{ scale: 1.02, y: -5 }}
                    >
                      <div className="stat-icon">⚡</div>
                      <div className="stat-value">2,350</div>
                      <div className="stat-label">Total XP</div>
                      <motion.div 
                        className="stat-glow"
                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                      />
                    </motion.div>
                    
                    <motion.div 
                      className="stat-card"
                      whileHover={{ scale: 1.02, y: -5 }}
                    >
                      <div className="stat-icon">🔥</div>
                      <div className="stat-value">7</div>
                      <div className="stat-label">Day Streak</div>
                      <motion.div 
                        className="stat-glow"
                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                      />
                    </motion.div>
                    
                    <motion.div 
                      className="stat-card"
                      whileHover={{ scale: 1.02, y: -5 }}
                    >
                      <div className="stat-icon">🎯</div>
                      <div className="stat-value">4</div>
                      <div className="stat-label">Goals</div>
                      <motion.div 
                        className="stat-glow"
                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                      />
                    </motion.div>
                  </div>

                  <div className="achievements-preview">
                    <h3 className="section-title">Recent Badges</h3>
                    <div className="badges-row">
                      {['🎯', '📊', '💡', '🔥'].map((badge, i) => (
                        <motion.div
                          key={i}
                          className="badge-item"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: i * 0.1, type: 'spring' }}
                          whileHover={{ scale: 1.1, rotate: 10 }}
                        >
                          {badge}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
