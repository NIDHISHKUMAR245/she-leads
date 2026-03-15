import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '../components/ScrollReveal';
import { Trophy, Star, Lock, Sparkles, Award, Crown, Zap, Shield, Target } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Achievements.css';

const levelMilestones = [
  { level: 1, title: 'Newcomer', xp: 0, icon: '🌱' },
  { level: 2, title: 'Explorer', xp: 500, icon: '🗺️' },
  { level: 3, title: 'Learner', xp: 1000, icon: '📖' },
  { level: 5, title: 'Saver', xp: 2000, icon: '💰' },
  { level: 7, title: 'Budgeter', xp: 3500, icon: '📊' },
  { level: 10, title: 'Finance Pro', xp: 6000, icon: '🏆' },
  { level: 15, title: 'Wealth Builder', xp: 12000, icon: '💎' },
  { level: 20, title: 'Money Master', xp: 25000, icon: '👑' },
];

export default function Achievements() {
  const { state } = useApp();
  const { user } = state;
  
  const [selectedBadge, setSelectedBadge] = useState(null);
  const [showBadgeModal, setShowBadgeModal] = useState(false);
  
  const earnedBadges = user.badges.filter(b => b.earned);
  const lockedBadges = user.badges.filter(b => !b.earned);
  
  const currentMilestone = levelMilestones.filter(m => m.level <= user.level).pop();
  const nextMilestone = levelMilestones.find(m => m.level > user.level);
  
  const openBadgeModal = (badge) => {
    setSelectedBadge(badge);
    setShowBadgeModal(true);
  };
  
  return (
    <div className="achievements-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Achievements</h1>
          <p className="page-subtitle">Track your progress and celebrate your wins!</p>
        </div>
      </div>

      {/* Level Progress */}
      <motion.div 
        className="level-card card"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
      >
        <div className="level-header">
          <div className="level-badge-large">
            <Crown size={32} className="crown-icon" />
            <span className="level-number">{user.level}</span>
          </div>
          <div className="level-info">
            <h2>{currentMilestone?.title || 'Newcomer'}</h2>
            <p>Keep going to become a {nextMilestone?.title}!</p>
          </div>
          <div className="xp-display">
            <Zap size={20} />
            <span>{user.xp.toLocaleString()} XP</span>
          </div>
        </div>
        
        <div className="xp-progress">
          <div className="xp-bar">
            <motion.div 
              className="xp-fill"
              initial={{ width: 0 }}
              animate={{ width: `${(user.xp / user.xpToNextLevel) * 100}%` }}
              transition={{ duration: 1 }}
            />
          </div>
          <span className="xp-text">
            {user.xp.toLocaleString()} / {user.xpToNextLevel.toLocaleString()} XP to Level {user.level + 1}
          </span>
        </div>
        
        {/* Level Timeline */}
        <div className="level-timeline">
          {levelMilestones.slice(0, 6).map((milestone, index) => {
            const isReached = user.level >= milestone.level;
            const isCurrent = user.level === milestone.level;
            
            return (
              <div 
                key={milestone.level}
                className={`milestone ${isReached ? 'reached' : ''} ${isCurrent ? 'current' : ''}`}
              >
                <div className="milestone-icon">{milestone.icon}</div>
                <span className="milestone-level">Lv. {milestone.level}</span>
                <span className="milestone-title">{milestone.title}</span>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Stats Overview */}
      <ScrollReveal className="stats-row" y={50}>
        <motion.div 
          className="stat-card card"
          transition={{ delay: 0.0 }}
        >
          <Trophy size={28} className="stat-icon" />
          <div className="stat-value">{earnedBadges.length}</div>
          <div className="stat-label">Badges Earned</div>
        </motion.div>
        
        <motion.div 
          className="stat-card card"
          transition={{ delay: 0.08 }}
        >
          <Star size={28} className="stat-icon" />
          <div className="stat-value">{user.xp.toLocaleString()}</div>
          <div className="stat-label">Total XP</div>
        </motion.div>
        
        <motion.div 
          className="stat-card card"
          transition={{ delay: 0.16 }}
        >
          <Target size={28} className="stat-icon" />
          <div className="stat-value">{user.streak}</div>
          <div className="stat-label">Day Streak</div>
        </motion.div>
        
        <motion.div 
          className="stat-card card"
          transition={{ delay: 0.24 }}
        >
          <Shield size={28} className="stat-icon" />
          <div className="stat-value">{user.resilienceScore}</div>
          <div className="stat-label">Resilience Score</div>
        </motion.div>
      </ScrollReveal>

      {/* Earned Badges */}
      <section className="badges-section">
        <h2 className="section-title">
          <Award size={24} />
          Badges Earned ({earnedBadges.length})
        </h2>
        
        <ScrollReveal className="badges-grid" y={50}>
          {earnedBadges.map((badge, index) => (
            <motion.div
              key={badge.id}
              className="badge-card earned"
              transition={{ delay: index * 0.08, type: "spring" }}
              onClick={() => openBadgeModal(badge)}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="badge-glow" />
              <div className="badge-icon">{badge.icon}</div>
              <span className="badge-name">{badge.name}</span>
              <span className="badge-date">Earned {badge.earnedDate}</span>
            </motion.div>
          ))}
        </ScrollReveal>
      </section>

      {/* Locked Badges */}
      <section className="badges-section">
        <h2 className="section-title">
          <Lock size={24} />
          Badges to Unlock ({lockedBadges.length})
        </h2>
        
        <ScrollReveal className="badges-grid" y={50}>
          {lockedBadges.map((badge, index) => (
            <motion.div
              key={badge.id}
              className="badge-card locked"
              transition={{ delay: index * 0.06 }}
              onClick={() => openBadgeModal(badge)}
            >
              <div className="badge-icon locked">{badge.icon}</div>
              <span className="badge-name">{badge.name}</span>
              <span className="badge-hint">Keep going!</span>
            </motion.div>
          ))}
        </ScrollReveal>
      </section>

      {/* All Achievements List */}
      <section className="achievements-list-section">
        <h2 className="section-title">
          <Sparkles size={24} />
          Achievement Progress
        </h2>
        
        <ScrollReveal className="achievements-list" y={50}>
          {[
            { name: 'Complete First Transaction', progress: 100, xp: 50, completed: true },
            { name: 'Save ₹1,000', progress: 100, xp: 100, completed: true },
            { name: 'Complete 5 Challenges', progress: 80, xp: 150, completed: false },
            { name: 'Achieve 7 Day Streak', progress: 100, xp: 200, completed: true },
            { name: 'Reach Level 5', progress: 100, xp: 250, completed: true },
            { name: 'Save ₹10,000', progress: 45, xp: 300, completed: false },
            { name: 'Complete All Daily Challenges', progress: 60, xp: 350, completed: false },
            { name: 'Maintain Budget for 30 Days', progress: 25, xp: 500, completed: false },
          ].map((achievement, index) => (
            <motion.div
              key={achievement.name}
              className={`achievement-item ${achievement.completed ? 'completed' : ''}`}
              transition={{ delay: index * 0.05 }}
            >
              <div className="achievement-status">
                {achievement.completed ? (
                  <div className="check-icon">✓</div>
                ) : (
                  <div className="progress-circle">
                    <svg viewBox="0 0 36 36">
                      <path
                        className="circle-bg"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="circle-progress"
                        strokeDasharray={`${achievement.progress}, 100`}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <span>{achievement.progress}%</span>
                  </div>
                )}
              </div>
              
              <div className="achievement-info">
                <span className="achievement-name">{achievement.name}</span>
                {!achievement.completed && (
                  <div className="achievement-progress-bar">
                    <div 
                      className="achievement-progress-fill"
                      style={{ width: `${achievement.progress}%` }}
                    />
                  </div>
                )}
              </div>
              
              <div className="achievement-reward">
                <Star size={14} />
                <span>+{achievement.xp} XP</span>
              </div>
            </motion.div>
          ))}
        </ScrollReveal>
      </section>

      {/* Badge Modal */}
      <AnimatePresence>
        {showBadgeModal && selectedBadge && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowBadgeModal(false)}
          >
            <motion.div 
              className="badge-modal"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <div className={`badge-modal-icon ${selectedBadge.earned ? 'earned' : 'locked'}`}>
                {selectedBadge.icon}
              </div>
              <h3>{selectedBadge.name}</h3>
              {selectedBadge.earned ? (
                <>
                  <p className="earned-text">🎉 Earned on {selectedBadge.earnedDate}</p>
                  <p className="badge-description">
                    Congratulations on achieving this milestone! Keep up the great work!
                  </p>
                </>
              ) : (
                <>
                  <p className="locked-text">🔒 Not yet earned</p>
                  <p className="badge-description">
                    Complete the required objectives to unlock this badge!
                  </p>
                </>
              )}
              <button 
                className="btn btn-primary"
                onClick={() => setShowBadgeModal(false)}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
