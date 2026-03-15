import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import {
  User,
  Bell,
  Shield,
  Palette,
  CreditCard,
  HelpCircle,
  LogOut,
  Camera,
  ChevronRight,
  Moon,
  Sun,
  Globe,
  Lock,
  Mail,
  Phone,
  Save,
  Check
} from 'lucide-react';
import './Settings.css';

const Settings = () => {
  const { state } = useApp();
  const [activeTab, setActiveTab] = useState('profile');
  const [saved, setSaved] = useState(false);
  
  const [profile, setProfile] = useState({
    name: state.user.name,
    email: 'priya@example.com',
    phone: '+91 98765 43210',
    avatar: state.user.avatar
  });

  const [notifications, setNotifications] = useState({
    spending: true,
    savings: true,
    challenges: true,
    achievements: true,
    tips: false,
    newsletter: false
  });

  const [preferences, setPreferences] = useState({
    currency: 'INR',
    language: 'English',
    theme: 'light'
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <User /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell /> },
    { id: 'preferences', label: 'Preferences', icon: <Palette /> },
    { id: 'security', label: 'Security', icon: <Shield /> },
    { id: 'payment', label: 'Payment Methods', icon: <CreditCard /> },
    { id: 'help', label: 'Help & Support', icon: <HelpCircle /> }
  ];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleNotification = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <motion.div
      className="settings-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="page-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your account and preferences</p>
        </div>
        <button className={`save-btn ${saved ? 'saved' : ''}`} onClick={handleSave}>
          {saved ? <><Check /> Saved</> : <><Save /> Save Changes</>}
        </button>
      </div>

      <div className="settings-container">
        {/* Sidebar */}
        <div className="settings-sidebar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
              <ChevronRight className="chevron" />
            </button>
          ))}
          
          <button className="tab-btn logout">
            <LogOut />
            <span>Log Out</span>
          </button>
        </div>

        {/* Content */}
        <div className="settings-content">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <motion.div
              className="tab-content"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2>Profile Settings</h2>
              <p className="tab-description">Update your personal information</p>

              <div className="avatar-section">
                <div className="avatar-preview">
                  <span>{profile.avatar}</span>
                </div>
                <div className="avatar-actions">
                  <button className="upload-btn">
                    <Camera /> Change Avatar
                  </button>
                  <p>JPG, PNG or GIF. Max 2MB</p>
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label>
                    <User size={16} /> Full Name
                  </label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>
                    <Mail size={16} /> Email Address
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>
                    <Phone size={16} /> Phone Number
                  </label>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="level-info">
                <div className="level-badge">Level {state.user.level}</div>
                <div className="level-details">
                  <h4>Financial Explorer</h4>
                  <p>{state.user.xp} XP earned • {state.user.badges} badges collected</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <motion.div
              className="tab-content"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2>Notification Settings</h2>
              <p className="tab-description">Choose what updates you want to receive</p>

              <div className="notification-list">
                <div className="notification-item">
                  <div className="notification-info">
                    <h4>Spending Alerts</h4>
                    <p>Get notified when you're approaching budget limits</p>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={notifications.spending}
                      onChange={() => toggleNotification('spending')}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h4>Savings Goals</h4>
                    <p>Updates on your savings progress and milestones</p>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={notifications.savings}
                      onChange={() => toggleNotification('savings')}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h4>Challenge Reminders</h4>
                    <p>Reminders about ongoing and new challenges</p>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={notifications.challenges}
                      onChange={() => toggleNotification('challenges')}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h4>Achievement Unlocked</h4>
                    <p>Celebrate when you earn new badges</p>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={notifications.achievements}
                      onChange={() => toggleNotification('achievements')}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h4>Financial Tips</h4>
                    <p>Receive personalized money-saving tips</p>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={notifications.tips}
                      onChange={() => toggleNotification('tips')}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h4>Newsletter</h4>
                    <p>Monthly digest with financial insights</p>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={notifications.newsletter}
                      onChange={() => toggleNotification('newsletter')}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>
            </motion.div>
          )}

          {/* Preferences Tab */}
          {activeTab === 'preferences' && (
            <motion.div
              className="tab-content"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2>Preferences</h2>
              <p className="tab-description">Customize your app experience</p>

              <div className="preference-section">
                <h3>
                  <Globe /> Region & Language
                </h3>
                <div className="preference-grid">
                  <div className="form-group">
                    <label>Currency</label>
                    <select
                      value={preferences.currency}
                      onChange={(e) => setPreferences({ ...preferences, currency: e.target.value })}
                    >
                      <option value="INR">₹ Indian Rupee (INR)</option>
                      <option value="USD">$ US Dollar (USD)</option>
                      <option value="EUR">€ Euro (EUR)</option>
                      <option value="GBP">£ British Pound (GBP)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Language</label>
                    <select
                      value={preferences.language}
                      onChange={(e) => setPreferences({ ...preferences, language: e.target.value })}
                    >
                      <option value="English">English</option>
                      <option value="Hindi">हिंदी (Hindi)</option>
                      <option value="Tamil">தமிழ் (Tamil)</option>
                      <option value="Telugu">తెలుగు (Telugu)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="preference-section">
                <h3>
                  <Palette /> Appearance
                </h3>
                <div className="theme-selector">
                  <button
                    className={`theme-option ${preferences.theme === 'light' ? 'active' : ''}`}
                    onClick={() => setPreferences({ ...preferences, theme: 'light' })}
                  >
                    <Sun />
                    Light
                  </button>
                  <button
                    className={`theme-option ${preferences.theme === 'dark' ? 'active' : ''}`}
                    onClick={() => setPreferences({ ...preferences, theme: 'dark' })}
                  >
                    <Moon />
                    Dark
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <motion.div
              className="tab-content"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2>Security Settings</h2>
              <p className="tab-description">Keep your account safe and secure</p>

              <div className="security-section">
                <div className="security-item">
                  <div className="security-icon">
                    <Lock />
                  </div>
                  <div className="security-info">
                    <h4>Change Password</h4>
                    <p>Update your password regularly for better security</p>
                  </div>
                  <button className="action-btn">Change</button>
                </div>

                <div className="security-item">
                  <div className="security-icon active">
                    <Shield />
                  </div>
                  <div className="security-info">
                    <h4>Two-Factor Authentication</h4>
                    <p>Add an extra layer of security to your account</p>
                    <span className="status enabled">Enabled</span>
                  </div>
                  <button className="action-btn">Manage</button>
                </div>

                <div className="security-item">
                  <div className="security-icon">
                    <Phone />
                  </div>
                  <div className="security-info">
                    <h4>Trusted Devices</h4>
                    <p>Manage devices that can access your account</p>
                  </div>
                  <button className="action-btn">View All</button>
                </div>
              </div>

              <div className="danger-zone">
                <h3>Danger Zone</h3>
                <div className="danger-item">
                  <div>
                    <h4>Delete Account</h4>
                    <p>Permanently delete your account and all data</p>
                  </div>
                  <button className="delete-btn">Delete Account</button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Payment Methods Tab */}
          {activeTab === 'payment' && (
            <motion.div
              className="tab-content"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2>Payment Methods</h2>
              <p className="tab-description">Manage your linked accounts and cards</p>

              <div className="payment-list">
                <div className="payment-card">
                  <div className="card-visual">
                    <div className="card-brand">HDFC</div>
                    <div className="card-number">•••• •••• •••• 4532</div>
                  </div>
                  <div className="card-info">
                    <span className="card-type">Debit Card</span>
                    <span className="card-expiry">Exp: 12/26</span>
                  </div>
                  <button className="remove-btn">Remove</button>
                </div>

                <div className="payment-card">
                  <div className="card-visual upi">
                    <div className="card-brand">UPI</div>
                    <div className="card-number">priya@okaxis</div>
                  </div>
                  <div className="card-info">
                    <span className="card-type">UPI ID</span>
                    <span className="card-status">Primary</span>
                  </div>
                  <button className="remove-btn">Remove</button>
                </div>

                <button className="add-payment-btn">
                  <CreditCard /> Add Payment Method
                </button>
              </div>
            </motion.div>
          )}

          {/* Help Tab */}
          {activeTab === 'help' && (
            <motion.div
              className="tab-content"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2>Help & Support</h2>
              <p className="tab-description">Get help and find answers</p>

              <div className="help-options">
                <a href="#" className="help-item">
                  <div className="help-icon">📚</div>
                  <div className="help-info">
                    <h4>Help Center</h4>
                    <p>Browse FAQs and guides</p>
                  </div>
                  <ChevronRight />
                </a>

                <a href="#" className="help-item">
                  <div className="help-icon">💬</div>
                  <div className="help-info">
                    <h4>Live Chat</h4>
                    <p>Chat with our support team</p>
                  </div>
                  <ChevronRight />
                </a>

                <a href="#" className="help-item">
                  <div className="help-icon">📧</div>
                  <div className="help-info">
                    <h4>Email Support</h4>
                    <p>support@sheleads.finance</p>
                  </div>
                  <ChevronRight />
                </a>

                <a href="#" className="help-item">
                  <div className="help-icon">🐛</div>
                  <div className="help-info">
                    <h4>Report a Bug</h4>
                    <p>Help us improve the app</p>
                  </div>
                  <ChevronRight />
                </a>
              </div>

              <div className="app-info">
                <p>SheLeads Finance v1.0.0</p>
                <p>Made with 💜 for women's financial empowerment</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Settings;
