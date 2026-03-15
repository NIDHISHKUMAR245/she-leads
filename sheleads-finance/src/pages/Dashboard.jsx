import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '../components/ScrollReveal';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import {
  TrendingUp, TrendingDown, Wallet, Target, Trophy, 
  Zap, Shield, ArrowUpRight, ArrowDownRight, Sparkles, Star, Crown, Flame, Gift
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Dashboard.css';

const spendingData = [
  { name: 'Mon', spending: 1200, savings: 500 },
  { name: 'Tue', spending: 800, savings: 700 },
  { name: 'Wed', spending: 1500, savings: 400 },
  { name: 'Thu', spending: 600, savings: 900 },
  { name: 'Fri', spending: 2000, savings: 300 },
  { name: 'Sat', spending: 1800, savings: 600 },
  { name: 'Sun', spending: 900, savings: 800 },
];

const categoryData = [
  { name: 'Food', value: 8500, color: '#8B5CF6' },
  { name: 'Transport', value: 3200, color: '#3B82F6' },
  { name: 'Shopping', value: 5500, color: '#EC4899' },
  { name: 'Utilities', value: 4200, color: '#10B981' },
  { name: 'Entertainment', value: 2500, color: '#F59E0B' },
  { name: 'Health', value: 3100, color: '#EF4444' },
];

// Floating Particle Component
const FloatingParticle = ({ delay, type }) => {
  const icons = {
    coin: '🪙',
    star: '⭐',
    sparkle: '✨',
    gem: '💎',
    heart: '💜'
  };
  
  return (
    <motion.div
      className="floating-particle"
      initial={{ 
        y: 100, 
        x: Math.random() * 100 - 50, 
        opacity: 0, 
        scale: 0 
      }}
      animate={{ 
        y: -100, 
        x: Math.random() * 100 - 50, 
        opacity: [0, 1, 1, 0], 
        scale: [0, 1, 1, 0.5],
        rotate: 360
      }}
      transition={{ 
        duration: 3, 
        delay, 
        repeat: Infinity, 
        repeatDelay: Math.random() * 2 
      }}
    >
      {icons[type]}
    </motion.div>
  );
};

// Animated Counter Component
const AnimatedCounter = ({ value, prefix = '', suffix = '' }) => {
  const [displayValue, setDisplayValue] = useState(0);
  
  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const stepValue = value / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += stepValue;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);
    
    return () => clearInterval(timer);
  }, [value]);
  
  return <span>{prefix}{displayValue.toLocaleString()}{suffix}</span>;
};

// XP Gain Popup
const XPGainPopup = ({ amount, onComplete }) => (
  <motion.div
    className="xp-gain-popup"
    initial={{ y: 0, opacity: 1, scale: 1 }}
    animate={{ y: -50, opacity: 0, scale: 1.5 }}
    transition={{ duration: 1 }}
    onAnimationComplete={onComplete}
  >
    +{amount} XP
  </motion.div>
);

export default function Dashboard() {
  const { state } = useApp();
  const { user, savingsGoals, challenges } = state;
  const [showXPGain, setShowXPGain] = useState(false);
  const [particles, setParticles] = useState([]);
  
  const xpProgress = (user.xp / user.xpToNextLevel) * 100;
  const budgetUsed = (user.monthlySpent / user.monthlyBudget) * 100;
  const remainingBudget = user.monthlyBudget - user.monthlySpent;
  
  const completedChallenges = challenges.filter(c => c.completed).length;
  const earnedBadges = user.badges.filter(b => b.earned).length;
  
  // Generate floating particles
  useEffect(() => {
    const types = ['coin', 'star', 'sparkle', 'gem', 'heart'];
    const newParticles = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      type: types[i % types.length],
      delay: i * 0.5
    }));
    setParticles(newParticles);
  }, []);
  
  return (
    <div className="dashboard gamified">
      {/* Floating Particles Background */}
      <div className="particles-container">
        {particles.map(p => (
          <FloatingParticle key={p.id} delay={p.delay} type={p.type} />
        ))}
      </div>
      
      {/* Animated Background Shapes */}
      <div className="bg-shapes">
        <motion.div 
          className="bg-shape shape-1"
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="bg-shape shape-2"
          animate={{ 
            rotate: -360,
            y: [0, -20, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="dashboard-header">
        <div>
          <motion.h1 
            className="dashboard-title"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5, delay: 1 }}
              style={{ display: 'inline-block' }}
            >
              👋
            </motion.span>
            {' '}Welcome back, {user.name}!
          </motion.h1>
          <motion.p 
            className="dashboard-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Sparkles size={16} className="inline-icon" />
            You're on a {user.streak}-day streak! Keep it up!
          </motion.p>
        </div>
        
        {/* Level Badge with Glow */}
        <motion.div 
          className="level-badge-container"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", delay: 0.2, stiffness: 200 }}
        >
          <motion.div 
            className="level-badge"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            animate={{ 
              boxShadow: [
                '0 0 20px rgba(139, 92, 246, 0.5)',
                '0 0 40px rgba(139, 92, 246, 0.8)',
                '0 0 20px rgba(139, 92, 246, 0.5)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Crown className="crown-icon" size={16} />
            <span className="level-text">LVL</span>
            <span className="level-number">{user.level}</span>
            <div className="badge-sparkles">
              {[...Array(3)].map((_, i) => (
                <motion.span
                  key={i}
                  className="badge-sparkle"
                  animate={{
                    scale: [0, 1, 0],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 1.5,
                    delay: i * 0.3,
                    repeat: Infinity
                  }}
                >
                  ✨
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* XP Progress Section - Game Style */}
      <motion.div 
        className="xp-section card game-card"
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ type: "spring" }}
        whileHover={{ scale: 1.02 }}
      >
        <div className="xp-glow" />
        <div className="xp-header">
          <div className="xp-info">
            <motion.div 
              className="xp-icon-container"
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.2, 1]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Zap className="xp-icon" size={28} />
              <div className="xp-icon-ring" />
            </motion.div>
            <div>
              <span className="xp-label">⚡ EXPERIENCE POINTS</span>
              <div className="xp-value-container">
                <AnimatedCounter value={user.xp} />
                <span className="xp-separator">/</span>
                <span className="xp-max">{user.xpToNextLevel.toLocaleString()}</span>
                <span className="xp-text">XP</span>
              </div>
            </div>
          </div>
          <div className="level-preview">
            <span className="current-level">LVL {user.level}</span>
            <motion.div 
              className="level-arrow"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              →
            </motion.div>
            <span className="next-level">LVL {user.level + 1}</span>
          </div>
        </div>
        
        <div className="xp-progress-container">
          <div className="xp-progress-track">
            <motion.div 
              className="xp-progress-bar"
              initial={{ width: 0 }}
              animate={{ width: `${xpProgress}%` }}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
            >
              <div className="xp-progress-shine" />
              <motion.div 
                className="xp-progress-particles"
                animate={{ x: [0, 100] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
            {/* XP Milestones */}
            {[25, 50, 75].map(milestone => (
              <div 
                key={milestone} 
                className={`xp-milestone ${xpProgress >= milestone ? 'reached' : ''}`}
                style={{ left: `${milestone}%` }}
              >
                <Star size={12} />
              </div>
            ))}
          </div>
          <motion.div 
            className="xp-indicator"
            initial={{ left: 0 }}
            animate={{ left: `${xpProgress}%` }}
            transition={{ duration: 1.5, delay: 0.5 }}
          >
            <Flame size={20} />
          </motion.div>
        </div>
        
        <div className="xp-footer">
          <motion.p 
            className="xp-hint"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🎯 <AnimatedCounter value={user.xpToNextLevel - user.xp} /> XP until Level {user.level + 1} unlock!
          </motion.p>
          <motion.button 
            className="boost-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Gift size={16} /> Daily Bonus
          </motion.button>
        </div>
        
        {/* XP Gain Popup */}
        <AnimatePresence>
          {showXPGain && (
            <XPGainPopup amount={50} onComplete={() => setShowXPGain(false)} />
          )}
        </AnimatePresence>
      </motion.div>

      {/* Power-Up Stats Grid */}
      <ScrollReveal className="stats-grid power-ups" y={70} duration={0.7}>
        {[
          {
            icon: Wallet,
            label: 'Budget Shield',
            value: remainingBudget,
            prefix: '₹',
            trend: `${(100 - budgetUsed).toFixed(0)}% left`,
            color: '#8B5CF6',
            progress: budgetUsed,
            powerIcon: '🛡️'
          },
          {
            icon: Target,
            label: 'Savings Power',
            value: user.totalSavings,
            prefix: '₹',
            trend: '+12% this month',
            color: '#10B981',
            powerIcon: '💰'
          },
          {
            icon: Shield,
            label: 'Resilience Armor',
            value: user.resilienceScore,
            suffix: '/100',
            trend: 'Excellent',
            color: '#3B82F6',
            progress: user.resilienceScore,
            powerIcon: '⚔️'
          },
          {
            icon: TrendingDown,
            label: 'Spending Control',
            value: user.monthlySpent,
            prefix: '₹',
            trend: '-8% vs last month',
            color: '#EC4899',
            isNegative: true,
            powerIcon: '🎯'
          }
        ].map((stat, index) => (
          <motion.div 
            key={stat.label}
            className="stat-card power-card card"
            transition={{ delay: index * 0.1, type: "spring" }}
            whileHover={{ 
              y: -8, 
              scale: 1.02,
              transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="power-glow" style={{ background: `radial-gradient(circle, ${stat.color}30 0%, transparent 70%)` }} />
            
            <div className="power-header">
              <motion.div 
                className="power-icon-badge"
                animate={{ 
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
              >
                {stat.powerIcon}
              </motion.div>
              <motion.div 
                className="stat-icon"
                style={{ background: `${stat.color}20` }}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <stat.icon size={22} color={stat.color} />
              </motion.div>
            </div>
            
            <div className="stat-content">
              <span className="stat-label">{stat.label}</span>
              <motion.span 
                className="stat-value"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1, type: "spring" }}
              >
                {stat.prefix}<AnimatedCounter value={stat.value} />{stat.suffix}
              </motion.span>
              <div className={`stat-trend ${stat.isNegative ? 'positive' : 'positive'}`}>
                {stat.isNegative ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
                <span>{stat.trend}</span>
              </div>
            </div>
            
            {stat.progress !== undefined && (
              <div className="power-meter">
                <motion.div 
                  className="power-meter-fill"
                  style={{ background: `linear-gradient(90deg, ${stat.color}, ${stat.color}80)` }}
                  initial={{ width: 0 }}
                  animate={{ width: `${stat.progress}%` }}
                  transition={{ duration: 1.5, delay: 0.8 }}
                />
                <div className="power-meter-shine" />
              </div>
            )}
            
            {/* Floating particles on card */}
            <motion.div 
              className="card-particle"
              animate={{ 
                y: [-10, 10, -10],
                opacity: [0.3, 0.7, 0.3]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              ✨
            </motion.div>
          </motion.div>
        ))}
      </ScrollReveal>

      {/* Charts Section - Game Style */}
      <ScrollReveal className="charts-grid gamified-charts" y={70} duration={0.7}>
        {/* Spending vs Savings Battle */}
        <motion.div 
          className="chart-card card game-card"
          whileHover={{ scale: 1.01 }}
        >
          <div className="chart-header-game">
            <div>
              <h3 className="chart-title">
                <motion.span
                  animate={{ rotate: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ display: 'inline-block' }}
                >
                  ⚔️
                </motion.span>
                {' '}Spending vs Savings Battle
              </h3>
              <p className="chart-subtitle">Your weekly financial arena</p>
            </div>
            <div className="chart-score">
              <span className="score-label">Score</span>
              <motion.span 
                className="score-value"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
              >
                +420
              </motion.span>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={spendingData}>
                <defs>
                  <linearGradient id="spendingGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EC4899" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#EC4899" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="savingsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} />
                <YAxis stroke="#9CA3AF" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    background: 'linear-gradient(135deg, #fff 0%, #f3f4f6 100%)', 
                    border: '2px solid #8B5CF6', 
                    borderRadius: '16px',
                    boxShadow: '0 10px 40px rgba(139, 92, 246, 0.2)'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="spending" 
                  stroke="#EC4899" 
                  fillOpacity={1} 
                  fill="url(#spendingGradient)" 
                  strokeWidth={3}
                />
                <Area 
                  type="monotone" 
                  dataKey="savings" 
                  stroke="#10B981" 
                  fillOpacity={1} 
                  fill="url(#savingsGradient)" 
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-legend game-legend">
            <motion.span 
              className="legend-item team-red"
              whileHover={{ scale: 1.1 }}
            >
              <span className="legend-dot" style={{ background: '#EC4899' }} />
              💸 Spending
            </motion.span>
            <motion.span 
              className="legend-item team-green"
              whileHover={{ scale: 1.1 }}
            >
              <span className="legend-dot" style={{ background: '#10B981' }} />
              💰 Savings
            </motion.span>
          </div>
        </motion.div>

        {/* Category Breakdown - Treasure Map */}
        <motion.div 
          className="chart-card card game-card"
          whileHover={{ scale: 1.01 }}
        >
          <div className="chart-header-game">
            <div>
              <h3 className="chart-title">
                🗺️ Spending Treasure Map
              </h3>
              <p className="chart-subtitle">Where your gold flows</p>
            </div>
          </div>
          <div className="chart-container pie-chart">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => `₹${value.toLocaleString()}`}
                  contentStyle={{ 
                    background: 'linear-gradient(135deg, #fff 0%, #f3f4f6 100%)', 
                    border: '2px solid #8B5CF6', 
                    borderRadius: '16px',
                    boxShadow: '0 10px 40px rgba(139, 92, 246, 0.2)'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="category-list game-categories">
            {categoryData.map((cat, index) => (
              <motion.div 
                key={cat.name} 
                className="category-item"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ x: 5, scale: 1.02 }}
              >
                <span className="category-dot glow" style={{ background: cat.color, boxShadow: `0 0 10px ${cat.color}` }} />
                <span className="category-name">{cat.name}</span>
                <span className="category-value">₹{cat.value.toLocaleString()}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
        </ScrollReveal>

      {/* Quest Board & Achievement Stats */}
      <ScrollReveal className="bottom-grid quest-section" y={70} duration={0.7}>
        {/* Quest Progress - Savings Goals */}
        <motion.div 
          className="goals-card card game-card quest-board"
        >
          <div className="quest-header">
            <h3 className="card-title">
              <motion.span
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
                style={{ display: 'inline-block' }}
              >
                🎯
              </motion.span>
              {' '}Active Quests
            </h3>
            <span className="quest-count">{savingsGoals.length} quests</span>
          </div>
          <div className="goals-list quest-list">
            {savingsGoals.slice(0, 3).map((goal, index) => (
              <motion.div 
                key={goal.id} 
                className="goal-item quest-item"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + index * 0.15, type: "spring" }}
                whileHover={{ scale: 1.02, x: 5 }}
              >
                <motion.div 
                  className="goal-icon quest-icon"
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                >
                  {goal.icon}
                </motion.div>
                <div className="goal-details">
                  <span className="goal-name quest-name">{goal.name}</span>
                  <div className="goal-progress-bar quest-progress">
                    <motion.div 
                      className="goal-progress-fill"
                      style={{ background: `linear-gradient(90deg, ${goal.color}, ${goal.color}80)` }}
                      initial={{ width: 0 }}
                      animate={{ width: `${(goal.current / goal.target) * 100}%` }}
                      transition={{ duration: 1.5, delay: 1 + index * 0.15, type: "spring" }}
                    />
                    <div className="quest-progress-shine" />
                  </div>
                  <span className="goal-amounts quest-amounts">
                    <span className="current">₹{goal.current.toLocaleString()}</span>
                    <span className="separator">/</span>
                    <span className="target">₹{goal.target.toLocaleString()}</span>
                  </span>
                </div>
                <motion.div 
                  className="goal-percent quest-percent"
                  style={{ 
                    background: `linear-gradient(135deg, ${goal.color}20, ${goal.color}40)`,
                    color: goal.color
                  }}
                  whileHover={{ scale: 1.1 }}
                >
                  {Math.round((goal.current / goal.target) * 100)}%
                </motion.div>
              </motion.div>
            ))}
          </div>
          <motion.button 
            className="view-all-quests"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            View All Quests →
          </motion.button>
        </motion.div>

        {/* Achievement Stats - Trophy Room */}
        <motion.div 
          className="quick-stats card game-card trophy-room"
        >
          <h3 className="card-title">
            🏆 Trophy Room
          </h3>
          <div className="quick-stats-grid trophy-grid">
            {[
              { icon: '🔥', value: user.streak, label: 'Day Streak', color: '#F59E0B' },
              { icon: '🏆', value: earnedBadges, label: 'Badges', color: '#8B5CF6' },
              { icon: '✅', value: completedChallenges, label: 'Challenges', color: '#10B981' },
              { icon: '📊', value: savingsGoals.length, label: 'Quests', color: '#3B82F6' }
            ].map((stat, index) => (
              <motion.div 
                key={stat.label}
                className="quick-stat trophy-stat"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1, type: "spring", stiffness: 300 }}
                whileHover={{ 
                  scale: 1.1, 
                  rotate: [0, 5, -5, 0],
                  transition: { duration: 0.3 }
                }}
              >
                <motion.span 
                  className="quick-stat-icon trophy-icon"
                  animate={{ 
                    y: [0, -5, 0],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                >
                  {stat.icon}
                </motion.span>
                <motion.span 
                  className="quick-stat-value trophy-value"
                  style={{ color: stat.color }}
                >
                  <AnimatedCounter value={stat.value} />
                </motion.span>
                <span className="quick-stat-label trophy-label">{stat.label}</span>
                <div className="trophy-glow" style={{ background: `radial-gradient(circle, ${stat.color}30, transparent)` }} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </ScrollReveal>

      {/* Financial Health - Power Level Meter */}
      <ScrollReveal y={70} duration={0.7}>
      <motion.div 
        className="health-card card game-card power-level-card"
        whileHover={{ scale: 1.01 }}
      >
        <div className="health-header power-header">
          <div>
            <h3 className="card-title">
              <motion.span
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ display: 'inline-block' }}
              >
                ⚡
              </motion.span>
              {' '}Financial Power Level
            </h3>
            <p className="power-subtitle">Your financial strength meter</p>
          </div>
          <motion.span 
            className="health-status power-status excellent"
            animate={{ 
              scale: [1, 1.05, 1],
              boxShadow: [
                '0 0 10px rgba(16, 185, 129, 0.3)',
                '0 0 20px rgba(16, 185, 129, 0.5)',
                '0 0 10px rgba(16, 185, 129, 0.3)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ⭐ EXCELLENT
          </motion.span>
        </div>
        
        <div className="health-meter power-meter-container">
          <div className="meter-track power-track">
            <motion.div 
              className="meter-fill power-fill"
              initial={{ width: 0 }}
              animate={{ width: `${user.resilienceScore}%` }}
              transition={{ duration: 2, delay: 1.2, type: "spring" }}
            >
              <div className="power-fill-glow" />
              <motion.div 
                className="power-particles"
                animate={{ x: ['0%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
            
            {/* Power Level Markers */}
            {[25, 50, 75].map(level => (
              <motion.div 
                key={level}
                className={`power-marker ${user.resilienceScore >= level ? 'active' : ''}`}
                style={{ left: `${level}%` }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.5 + level * 0.01 }}
              >
                <Star size={14} />
              </motion.div>
            ))}
            
            <motion.div 
              className="meter-indicator power-indicator"
              initial={{ left: 0 }}
              animate={{ left: `${user.resilienceScore}%` }}
              transition={{ duration: 2, delay: 1.2, type: "spring" }}
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [1, 0.8, 1] 
                }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                🔥
              </motion.div>
              <span className="power-value">{user.resilienceScore}</span>
            </motion.div>
          </div>
          
          <div className="meter-labels power-labels">
            {['Weak', 'Fair', 'Strong', 'LEGENDARY'].map((label, i) => (
              <motion.span 
                key={label}
                className={i === 3 && user.resilienceScore >= 75 ? 'active-label' : ''}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 + i * 0.1 }}
              >
                {label}
              </motion.span>
            ))}
          </div>
        </div>
        
        <motion.div 
          className="health-tips power-tips"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          <div className="tip-icon">💡</div>
          <div className="tip-content">
            <strong>Power Boost Available!</strong>
            <p>Increase your emergency fund to unlock the "Financial Guardian" badge!</p>
          </div>
          <motion.button 
            className="claim-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Sparkles size={16} /> Boost Now
          </motion.button>
        </motion.div>
      </motion.div>
      </ScrollReveal>
    </div>
  );
}
