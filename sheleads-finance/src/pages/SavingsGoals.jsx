import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '../components/ScrollReveal';
import { Plus, Target, TrendingUp, Check, Edit2, Trash2, X, PartyPopper } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './SavingsGoals.css';

const goalIcons = ['🎯', '✈️', '💻', '📚', '🏠', '🚗', '💍', '🎓', '🛡️', '💰', '🎁', '⭐'];
const goalColors = ['#8B5CF6', '#3B82F6', '#EC4899', '#10B981', '#F59E0B', '#EF4444', '#6366F1', '#14B8A6'];

export default function SavingsGoals() {
  const { state, dispatch } = useApp();
  const { savingsGoals, user } = state;
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [showContributeModal, setShowContributeModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [contribution, setContribution] = useState('');
  const [showCelebration, setShowCelebration] = useState(false);
  const [completedGoal, setCompletedGoal] = useState(null);
  
  const [newGoal, setNewGoal] = useState({
    name: '',
    target: '',
    icon: '🎯',
    color: '#8B5CF6'
  });
  
  const handleContribute = () => {
    const amount = parseFloat(contribution);
    if (!amount || !selectedGoal) return;
    
    dispatch({
      type: 'UPDATE_SAVINGS_GOAL',
      payload: {
        id: selectedGoal.id,
        amount
      }
    });
    
    // Check if goal is completed
    if (selectedGoal.current + amount >= selectedGoal.target) {
      setCompletedGoal(selectedGoal);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 5000);
    }
    
    setContribution('');
    setShowContributeModal(false);
    setSelectedGoal(null);
  };
  
  const openContributeModal = (goal) => {
    setSelectedGoal(goal);
    setShowContributeModal(true);
  };
  
  const totalSaved = savingsGoals.reduce((sum, g) => sum + g.current, 0);
  const totalTarget = savingsGoals.reduce((sum, g) => sum + g.target, 0);
  const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;
  
  return (
    <div className="savings-page">
      {/* Celebration Animation */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div 
            className="celebration-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="celebration-content"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0 }}
              transition={{ type: "spring", duration: 0.8 }}
            >
              <PartyPopper size={64} className="celebration-icon" />
              <h2>🎉 Goal Achieved!</h2>
              <p>Congratulations! You've completed your "{completedGoal?.name}" goal!</p>
              <p className="xp-reward">+100 XP Earned!</p>
              <div className="confetti">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="confetti-piece"
                    style={{
                      left: `${Math.random() * 100}%`,
                      background: goalColors[i % goalColors.length]
                    }}
                    initial={{ y: -20, opacity: 1 }}
                    animate={{ 
                      y: 400,
                      x: (Math.random() - 0.5) * 200,
                      rotate: Math.random() * 720,
                      opacity: 0 
                    }}
                    transition={{ duration: 2 + Math.random(), delay: i * 0.1 }}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="page-header">
        <div>
          <h1 className="page-title">Savings Goals</h1>
          <p className="page-subtitle">Track your progress towards financial milestones</p>
        </div>
        <motion.button
          className="btn btn-primary"
          onClick={() => setShowAddModal(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus size={20} />
          New Goal
        </motion.button>
      </div>

      {/* Overall Progress */}
      <motion.div 
        className="overall-progress card"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
      >
        <div className="overall-header">
          <div className="overall-icon">
            <Target size={32} />
          </div>
          <div className="overall-info">
            <h3>Total Savings Progress</h3>
            <p>You're doing great! Keep it up!</p>
          </div>
          <div className="overall-amount">
            <span className="saved">₹{totalSaved.toLocaleString()}</span>
            <span className="divider">/</span>
            <span className="target">₹{totalTarget.toLocaleString()}</span>
          </div>
        </div>
        
        <div className="overall-bar">
          <motion.div 
            className="overall-fill"
            initial={{ width: 0 }}
            animate={{ width: `${overallProgress}%` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </div>
        
        <div className="overall-stats">
          <div className="stat-item">
            <span className="stat-value">{savingsGoals.length}</span>
            <span className="stat-label">Active Goals</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{overallProgress.toFixed(0)}%</span>
            <span className="stat-label">Overall Progress</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">₹{(totalTarget - totalSaved).toLocaleString()}</span>
            <span className="stat-label">Remaining</span>
          </div>
        </div>
      </motion.div>

      {/* Goals Grid */}
      <ScrollReveal className="goals-grid" y={60}>
        {savingsGoals.map((goal, index) => {
          const progress = (goal.current / goal.target) * 100;
          const isCompleted = progress >= 100;
          
          return (
            <motion.div
              key={goal.id}
              className={`goal-card card ${isCompleted ? 'completed' : ''}`}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -5 }}
            >
              <div className="goal-header">
                <div 
                  className="goal-icon"
                  style={{ background: `${goal.color}20` }}
                >
                  {goal.icon}
                </div>
                {isCompleted && (
                  <motion.div 
                    className="completed-badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring" }}
                  >
                    <Check size={14} />
                    Completed
                  </motion.div>
                )}
              </div>
              
              <h3 className="goal-name">{goal.name}</h3>
              
              <div className="goal-progress-section">
                <div className="goal-amounts">
                  <span className="current">₹{goal.current.toLocaleString()}</span>
                  <span className="target">/ ₹{goal.target.toLocaleString()}</span>
                </div>
                
                <div className="goal-progress-bar">
                  <motion.div 
                    className="goal-progress-fill"
                    style={{ background: goal.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(progress, 100)}%` }}
                    transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                  />
                </div>
                
                <div className="goal-progress-info">
                  <span className="progress-percent">{progress.toFixed(0)}%</span>
                  <span className="remaining">
                    ₹{Math.max(0, goal.target - goal.current).toLocaleString()} to go
                  </span>
                </div>
              </div>
              
              {!isCompleted && (
                <motion.button
                  className="contribute-btn"
                  style={{ background: goal.color }}
                  onClick={() => openContributeModal(goal)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <TrendingUp size={18} />
                  Add Money
                </motion.button>
              )}
            </motion.div>
          );
        })}
        
        {/* Add New Goal Card */}
        <motion.div
          className="add-goal-card card"
          transition={{ delay: 0.1 }}
          onClick={() => setShowAddModal(true)}
          whileHover={{ y: -5 }}
        >
          <div className="add-icon">
            <Plus size={32} />
          </div>
          <p>Create New Goal</p>
        </motion.div>
      </ScrollReveal>

      {/* Contribute Modal */}
      <AnimatePresence>
        {showContributeModal && selectedGoal && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowContributeModal(false)}
          >
            <motion.div 
              className="modal-content"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="modal-header">
                <h2>Add to {selectedGoal.name}</h2>
                <button className="close-btn" onClick={() => setShowContributeModal(false)}>
                  <X size={24} />
                </button>
              </div>
              
              <div className="modal-body">
                <div className="goal-summary">
                  <span className="goal-emoji">{selectedGoal.icon}</span>
                  <div className="goal-details">
                    <span className="name">{selectedGoal.name}</span>
                    <span className="progress">
                      ₹{selectedGoal.current.toLocaleString()} / ₹{selectedGoal.target.toLocaleString()}
                    </span>
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Amount to Add (₹)</label>
                  <input
                    type="number"
                    placeholder="Enter amount"
                    value={contribution}
                    onChange={(e) => setContribution(e.target.value)}
                    autoFocus
                  />
                </div>
                
                <div className="quick-amounts">
                  {[500, 1000, 2000, 5000].map(amt => (
                    <button
                      key={amt}
                      className="quick-btn"
                      onClick={() => setContribution(amt.toString())}
                    >
                      ₹{amt.toLocaleString()}
                    </button>
                  ))}
                </div>
                
                {contribution && (
                  <div className="contribution-preview">
                    <p>After this contribution:</p>
                    <div className="preview-progress">
                      <div 
                        className="preview-fill"
                        style={{ 
                          width: `${Math.min(((selectedGoal.current + parseFloat(contribution)) / selectedGoal.target) * 100, 100)}%`,
                          background: selectedGoal.color
                        }}
                      />
                    </div>
                    <span className="preview-amount">
                      ₹{(selectedGoal.current + parseFloat(contribution || 0)).toLocaleString()} / ₹{selectedGoal.target.toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
              
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowContributeModal(false)}>
                  Cancel
                </button>
                <button 
                  className="btn btn-primary" 
                  onClick={handleContribute}
                  disabled={!contribution || parseFloat(contribution) <= 0}
                >
                  Add ₹{contribution || 0}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Goal Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAddModal(false)}
          >
            <motion.div 
              className="modal-content"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="modal-header">
                <h2>Create New Goal</h2>
                <button className="close-btn" onClick={() => setShowAddModal(false)}>
                  <X size={24} />
                </button>
              </div>
              
              <div className="modal-body">
                <div className="form-group">
                  <label>Goal Name</label>
                  <input
                    type="text"
                    placeholder="e.g., Vacation Fund"
                    value={newGoal.name}
                    onChange={(e) => setNewGoal({...newGoal, name: e.target.value})}
                  />
                </div>
                
                <div className="form-group">
                  <label>Target Amount (₹)</label>
                  <input
                    type="number"
                    placeholder="e.g., 50000"
                    value={newGoal.target}
                    onChange={(e) => setNewGoal({...newGoal, target: e.target.value})}
                  />
                </div>
                
                <div className="form-group">
                  <label>Choose an Icon</label>
                  <div className="icon-grid">
                    {goalIcons.map(icon => (
                      <button
                        key={icon}
                        className={`icon-btn ${newGoal.icon === icon ? 'active' : ''}`}
                        onClick={() => setNewGoal({...newGoal, icon})}
                      >
                        {icon}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Choose a Color</label>
                  <div className="color-grid">
                    {goalColors.map(color => (
                      <button
                        key={color}
                        className={`color-btn ${newGoal.color === color ? 'active' : ''}`}
                        style={{ background: color }}
                        onClick={() => setNewGoal({...newGoal, color})}
                      />
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
                <button 
                  className="btn btn-primary"
                  disabled={!newGoal.name || !newGoal.target}
                >
                  Create Goal
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
