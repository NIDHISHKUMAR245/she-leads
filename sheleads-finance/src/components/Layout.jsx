import React, { useState } from 'react';
import { NavLink, useLocation, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Receipt,
  Target,
  Trophy,
  Sparkles,
  Mic,
  Settings,
  Menu,
  X,
  Home,
  Shield,
  User,
} from 'lucide-react';
import ProfileModal from './ProfileModal';
import './Layout.css';

const navItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/transactions', icon: Receipt, label: 'Transactions' },
  { path: '/savings', icon: Target, label: 'Savings Goals' },
  { path: '/challenges', icon: Sparkles, label: 'Challenges' },
  { path: '/achievements', icon: Trophy, label: 'Achievements' },
  { path: '/assistant', icon: Mic, label: 'Voice Assistant' },
  { path: '/safety', icon: Shield, label: 'Digital Safety' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const username = localStorage.getItem('username') || 'User';
  const userAvatar = localStorage.getItem('userAvatar') || 'default';
  const avatarPhoto = localStorage.getItem('userAvatarPhoto') || '';

  const getAvatarDisplay = () => {
    if (userAvatar === 'photo' && avatarPhoto) {
      return <img src={avatarPhoto} alt="Profile" className="profile-btn-img" />;
    }
    const avatarEmojis = {
      default: '👩',
      ninja: '🥷',
      princess: '👸',
      superhero: '🦸‍♀️',
      wizard: '🧙‍♀️',
      astronaut: '👩‍🚀',
      artist: '👩‍🎨',
      scientist: '👩‍🔬',
    };
    return <span className="profile-btn-emoji">{avatarEmojis[userAvatar] || username.charAt(0).toUpperCase()}</span>;
  };

  return (
    <div className="layout">
      {/* Mobile Header */}
      <header className="mobile-header">
        <div className="mobile-header-content">
          <button 
            className="menu-toggle"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
          <div className="logo">
            <span className="logo-icon">💜</span>
            <span className="logo-text">SheLeads</span>
          </div>
          <motion.button 
            className="profile-header-btn"
            onClick={() => setProfileOpen(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {getAvatarDisplay()}
          </motion.button>
        </div>
      </header>

      {/* Profile Modal */}
      <ProfileModal isOpen={profileOpen} onClose={() => setProfileOpen(false)} />

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            className="sidebar-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside 
        className={`sidebar ${sidebarOpen ? 'open' : ''}`}
        initial={false}
      >
        <div className="sidebar-header">
          <div className="logo">
            <span className="logo-icon">💜</span>
            <span className="logo-text">SheLeads</span>
          </div>
          <button 
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
              {location.pathname === item.path && (
                <motion.div
                  className="nav-indicator"
                  layoutId="nav-indicator"
                  transition={{ type: "spring", duration: 0.5 }}
                />
              )}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <motion.div 
            className="user-card clickable"
            onClick={() => setProfileOpen(true)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="user-avatar">{getAvatarDisplay()}</div>
            <div className="user-info">
              <span className="user-name">{username}</span>
              <span className="user-level">Level 5 • 2,350 XP</span>
            </div>
          </motion.div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="page-container"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
