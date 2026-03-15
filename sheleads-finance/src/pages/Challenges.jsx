import React from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from '../components/ScrollReveal';
import { Sparkles, Clock, CheckCircle, Trophy, Flame, Star, Lock, Gift } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Challenges.css';

export default function Challenges() {
  const { state, dispatch } = useApp();
  const { challenges, user } = state;
  
  const dailyChallenges = challenges.filter(c => c.type === 'daily');
  const weeklyChallenges = challenges.filter(c => c.type === 'weekly');
  
  const completedToday = dailyChallenges.filter(c => c.completed).length;
  const totalDaily = dailyChallenges.length;
  
  const handleCompleteChallenge = (challengeId) => {
    dispatch({ type: 'COMPLETE_CHALLENGE', payload: challengeId });
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        title: '🎉 Challenge Completed!',
        message: 'You earned XP for completing the challenge!',
        type: 'success'
      }
    });
  };
  
  return (
    <div className="challenges-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Challenges</h1>
          <p className="page-subtitle">Complete challenges to earn XP and build better habits</p>
        </div>
        <div className="streak-badge">
          <Flame size={20} />
          <span>{user.streak} Day Streak</span>
        </div>
      </div>

      {/* Daily Progress */}
      <motion.div 
        className="daily-progress card"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
      >
        <div className="daily-header">
          <div className="daily-icon">
            <Sparkles size={28} />
          </div>
          <div className="daily-info">
            <h3>Today's Progress</h3>
            <p>{completedToday} of {totalDaily} daily challenges completed</p>
          </div>
          <div className="daily-reward">
            <Gift size={18} />
            <span>+50 Bonus XP</span>
          </div>
        </div>
        
        <div className="daily-bar">
          <motion.div 
            className="daily-fill"
            initial={{ width: 0 }}
            animate={{ width: `${(completedToday / totalDaily) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
          {[...Array(totalDaily)].map((_, i) => (
            <div 
              key={i} 
              className={`daily-dot ${i < completedToday ? 'completed' : ''}`}
              style={{ left: `${((i + 1) / totalDaily) * 100}%` }}
            />
          ))}
        </div>
        
        <p className="daily-hint">
          {completedToday === totalDaily 
            ? "🎉 All done! Come back tomorrow for new challenges!" 
            : `Complete ${totalDaily - completedToday} more to unlock bonus XP!`}
        </p>
      </motion.div>

      {/* Daily Challenges */}
      <section className="challenges-section">
        <div className="section-header">
          <h2>
            <Clock size={20} />
            Daily Challenges
          </h2>
          <span className="time-left">Resets in 8h 23m</span>
        </div>
        
        <ScrollReveal className="challenges-list" y={50}>
          {dailyChallenges.map((challenge, index) => (
            <motion.div
              key={challenge.id}
              className={`challenge-card card ${challenge.completed ? 'completed' : ''}`}
              transition={{ delay: index * 0.09 }}
            >
              <div className="challenge-status">
                {challenge.completed ? (
                  <motion.div 
                    className="status-icon completed"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring" }}
                  >
                    <CheckCircle size={24} />
                  </motion.div>
                ) : (
                  <div className="status-icon pending">
                    <Sparkles size={24} />
                  </div>
                )}
              </div>
              
              <div className="challenge-content">
                <h3>{challenge.title}</h3>
                <p>{challenge.description}</p>
              </div>
              
              <div className="challenge-reward">
                <Star size={16} />
                <span>+{challenge.xpReward} XP</span>
              </div>
              
              {!challenge.completed && (
                <motion.button
                  className="complete-btn"
                  onClick={() => handleCompleteChallenge(challenge.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Complete
                </motion.button>
              )}
            </motion.div>
          ))}
        </ScrollReveal>
      </section>

      {/* Weekly Challenges */}
      <section className="challenges-section">
        <div className="section-header">
          <h2>
            <Trophy size={20} />
            Weekly Challenges
          </h2>
          <span className="time-left">Resets in 4d 8h</span>
        </div>
        
        <ScrollReveal className="challenges-list" y={50}>
          {weeklyChallenges.map((challenge, index) => {
            const progress = challenge.progress || 0;
            const target = challenge.target || 1;
            const progressPercent = (progress / target) * 100;
            
            return (
              <motion.div
                key={challenge.id}
                className={`challenge-card card weekly ${challenge.completed ? 'completed' : ''}`}
                transition={{ delay: index * 0.09 }}
              >
                <div className="challenge-status">
                  {challenge.completed ? (
                    <motion.div 
                      className="status-icon completed"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring" }}
                    >
                      <CheckCircle size={24} />
                    </motion.div>
                  ) : (
                    <div className="status-icon pending weekly">
                      <Trophy size={24} />
                    </div>
                  )}
                </div>
                
                <div className="challenge-content">
                  <h3>{challenge.title}</h3>
                  <p>{challenge.description}</p>
                  
                  {!challenge.completed && (
                    <div className="progress-section">
                      <div className="progress-bar">
                        <motion.div 
                          className="progress-fill"
                          initial={{ width: 0 }}
                          animate={{ width: `${progressPercent}%` }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                      <span className="progress-text">{progress}/{target}</span>
                    </div>
                  )}
                </div>
                
                <div className="challenge-reward">
                  <Star size={16} />
                  <span>+{challenge.xpReward} XP</span>
                </div>
                
                {!challenge.completed && progress >= target && (
                  <motion.button
                    className="complete-btn"
                    onClick={() => handleCompleteChallenge(challenge.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Claim
                  </motion.button>
                )}
              </motion.div>
            );
          })}
        </ScrollReveal>
      </section>

      {/* Upcoming Challenges */}
      <section className="challenges-section">
        <div className="section-header">
          <h2>
            <Lock size={20} />
            Coming Soon
          </h2>
        </div>
        
        <ScrollReveal className="challenges-list" y={50}>
          {[
            { title: 'Investment Explorer', description: 'Learn about mutual funds and start investing', xpReward: 500 },
            { title: 'Emergency Fund Builder', description: 'Save 3 months of expenses for emergencies', xpReward: 1000 },
            { title: 'Budget Master Challenge', description: 'Stay within budget for 30 consecutive days', xpReward: 750 },
          ].map((challenge, index) => (
            <motion.div
              key={index}
              className="challenge-card card locked"
              transition={{ delay: index * 0.09 }}
            >
              <div className="challenge-status">
                <div className="status-icon locked">
                  <Lock size={24} />
                </div>
              </div>
              
              <div className="challenge-content">
                <h3>{challenge.title}</h3>
                <p>{challenge.description}</p>
              </div>
              
              <div className="challenge-reward">
                <Star size={16} />
                <span>+{challenge.xpReward} XP</span>
              </div>
              
              <span className="unlock-requirement">Reach Level 10</span>
            </motion.div>
          ))}
        </ScrollReveal>
      </section>
    </div>
  );
}
