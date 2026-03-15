import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  AlertTriangle,
  Lock,
  Eye,
  CreditCard,
  Smartphone,
  Mail,
  Link,
  CheckCircle,
  XCircle,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Phone,
  MessageSquare,
  Wifi,
  ShoppingBag
} from 'lucide-react';
import './DigitalSafety.css';

const DigitalSafety = () => {
  const [expandedTip, setExpandedTip] = useState(null);
  const [completedQuiz, setCompletedQuiz] = useState([]);
  const [quizAnswers, setQuizAnswers] = useState({});

  const safetyCategories = [
    {
      id: 'passwords',
      icon: <Lock />,
      title: 'Password Security',
      color: '#8B5CF6',
      tips: [
        'Use unique passwords for each account',
        'Enable two-factor authentication (2FA)',
        'Use a password manager',
        'Never share passwords via email or text',
        'Change passwords every 3-6 months'
      ]
    },
    {
      id: 'phishing',
      icon: <Mail />,
      title: 'Phishing Awareness',
      color: '#EC4899',
      tips: [
        'Check sender email addresses carefully',
        'Don\'t click suspicious links',
        'Verify requests for personal information',
        'Look for spelling errors in emails',
        'When in doubt, contact the company directly'
      ]
    },
    {
      id: 'payments',
      icon: <CreditCard />,
      title: 'Safe Online Payments',
      color: '#10B981',
      tips: [
        'Only shop on secure websites (HTTPS)',
        'Use credit cards instead of debit cards',
        'Set up transaction alerts',
        'Never save card details on shared devices',
        'Review statements regularly'
      ]
    },
    {
      id: 'mobile',
      icon: <Smartphone />,
      title: 'Mobile Security',
      color: '#F59E0B',
      tips: [
        'Keep apps and OS updated',
        'Download apps only from official stores',
        'Review app permissions regularly',
        'Enable remote wipe feature',
        'Use biometric authentication'
      ]
    }
  ];

  const scamScenarios = [
    {
      id: 1,
      title: 'The Urgent Email',
      description: 'You receive an email saying your bank account will be closed in 24 hours unless you click a link to verify your identity.',
      redFlags: ['Urgency/pressure tactics', 'Threatening account closure', 'Asking to click a link'],
      isScam: true,
      tip: 'Banks never threaten immediate account closure via email. Always log in directly through the official website.'
    },
    {
      id: 2,
      title: 'The Prize Winner',
      description: 'You get a text saying you\'ve won ₹50,000 in a lottery. Just pay ₹500 as "processing fee" to claim your prize.',
      redFlags: ['Unexpected prize', 'Asking for money upfront', 'Too good to be true'],
      isScam: true,
      tip: 'Legitimate lotteries never ask for fees. If you didn\'t enter, you can\'t win!'
    },
    {
      id: 3,
      title: 'The Job Offer',
      description: 'A recruiter contacts you about a high-paying work-from-home job. They ask for your ID and bank details for "onboarding".',
      redFlags: ['Unsolicited offer', 'Asking for sensitive info early', 'Vague job description'],
      isScam: true,
      tip: 'Real employers don\'t ask for bank details before you\'ve accepted an offer and completed paperwork.'
    },
    {
      id: 4,
      title: 'The Customer Support',
      description: 'Someone calls claiming to be from your bank\'s fraud department. They ask you to share your OTP to "secure your account".',
      redFlags: ['Asking for OTP', 'Unsolicited call', 'Creating urgency'],
      isScam: true,
      tip: 'Banks NEVER ask for OTPs. An OTP is like a digital signature - never share it with anyone.'
    }
  ];

  const safetyChecklist = [
    { id: 1, text: 'I use unique passwords for all accounts', icon: <Lock /> },
    { id: 2, text: 'I have 2FA enabled on important accounts', icon: <Smartphone /> },
    { id: 3, text: 'I verify sender before clicking email links', icon: <Mail /> },
    { id: 4, text: 'I only shop on secure (HTTPS) websites', icon: <ShoppingBag /> },
    { id: 5, text: 'I never share OTPs with anyone', icon: <MessageSquare /> },
    { id: 6, text: 'I check my bank statements regularly', icon: <Eye /> },
    { id: 7, text: 'I avoid public WiFi for banking', icon: <Wifi /> },
    { id: 8, text: 'I keep my apps updated', icon: <Smartphone /> }
  ];

  const [checkedItems, setCheckedItems] = useState([]);

  const toggleCheck = (id) => {
    setCheckedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const safetyScore = Math.round((checkedItems.length / safetyChecklist.length) * 100);

  const handleQuizAnswer = (scenarioId, answer) => {
    setQuizAnswers(prev => ({ ...prev, [scenarioId]: answer }));
    if (!completedQuiz.includes(scenarioId)) {
      setCompletedQuiz(prev => [...prev, scenarioId]);
    }
  };

  return (
    <motion.div
      className="digital-safety-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="page-header">
        <div>
          <h1>Digital Safety</h1>
          <p>Learn to protect yourself from online scams and fraud</p>
        </div>
        <div className="safety-score-badge">
          <Shield />
          <span>{safetyScore}% Safe</span>
        </div>
      </div>

      {/* Alert Banner */}
      <motion.div 
        className="alert-banner"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <AlertTriangle />
        <div>
          <strong>Stay Alert!</strong>
          <p>Scammers are getting smarter. Always verify before you trust.</p>
        </div>
      </motion.div>

      {/* Safety Categories */}
      <section className="safety-categories">
        <h2 className="section-title">Safety Essentials</h2>
        <div className="categories-grid">
          {safetyCategories.map((category, index) => (
            <motion.div
              key={category.id}
              className="category-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div 
                className="category-icon"
                style={{ background: `${category.color}20`, color: category.color }}
              >
                {category.icon}
              </div>
              <h3>{category.title}</h3>
              <ul className="tips-list">
                {category.tips.map((tip, i) => (
                  <li key={i}>
                    <CheckCircle size={14} />
                    {tip}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Spot the Scam Quiz */}
      <section className="scam-quiz">
        <h2 className="section-title">
          <Eye /> Spot the Scam
        </h2>
        <p className="section-description">
          Can you identify these common scam tactics? Test your knowledge!
        </p>

        <div className="scenarios-list">
          {scamScenarios.map((scenario, index) => (
            <motion.div
              key={scenario.id}
              className={`scenario-card ${completedQuiz.includes(scenario.id) ? 'completed' : ''}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div 
                className="scenario-header"
                onClick={() => setExpandedTip(expandedTip === scenario.id ? null : scenario.id)}
              >
                <div className="scenario-title">
                  <span className="scenario-number">{scenario.id}</span>
                  <h3>{scenario.title}</h3>
                </div>
                {expandedTip === scenario.id ? <ChevronUp /> : <ChevronDown />}
              </div>

              <AnimatePresence>
                {expandedTip === scenario.id && (
                  <motion.div
                    className="scenario-content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                  >
                    <p className="scenario-description">{scenario.description}</p>

                    {!completedQuiz.includes(scenario.id) ? (
                      <div className="quiz-buttons">
                        <button 
                          className="quiz-btn scam"
                          onClick={() => handleQuizAnswer(scenario.id, true)}
                        >
                          <XCircle /> This is a Scam
                        </button>
                        <button 
                          className="quiz-btn legit"
                          onClick={() => handleQuizAnswer(scenario.id, false)}
                        >
                          <CheckCircle /> This is Legitimate
                        </button>
                      </div>
                    ) : (
                      <div className="quiz-result">
                        <div className={`result-badge ${quizAnswers[scenario.id] === scenario.isScam ? 'correct' : 'incorrect'}`}>
                          {quizAnswers[scenario.id] === scenario.isScam ? (
                            <>
                              <CheckCircle /> Correct!
                            </>
                          ) : (
                            <>
                              <XCircle /> Incorrect
                            </>
                          )}
                        </div>
                        
                        <div className="red-flags">
                          <h4>🚩 Red Flags:</h4>
                          <ul>
                            {scenario.redFlags.map((flag, i) => (
                              <li key={i}>{flag}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="safety-tip">
                          <strong>💡 Tip:</strong> {scenario.tip}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Safety Checklist */}
      <section className="safety-checklist">
        <h2 className="section-title">
          <CheckCircle /> Your Safety Checklist
        </h2>
        <p className="section-description">
          Track your digital safety habits. Check off the items you practice regularly.
        </p>

        <div className="checklist-container">
          <div className="score-ring">
            <svg viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="8"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="url(#safetyGradient)"
                strokeWidth="8"
                strokeDasharray={`${safetyScore * 2.83} 283`}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
              <defs>
                <linearGradient id="safetyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
              </defs>
            </svg>
            <div className="score-text">
              <span className="score-value">{safetyScore}%</span>
              <span className="score-label">Safe</span>
            </div>
          </div>

          <div className="checklist-items">
            {safetyChecklist.map((item, index) => (
              <motion.div
                key={item.id}
                className={`checklist-item ${checkedItems.includes(item.id) ? 'checked' : ''}`}
                onClick={() => toggleCheck(item.id)}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="check-box">
                  {checkedItems.includes(item.id) && <CheckCircle />}
                </div>
                <div className="item-icon">{item.icon}</div>
                <span>{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contacts */}
      <section className="emergency-section">
        <h2 className="section-title">
          <Phone /> If You've Been Scammed
        </h2>
        <div className="emergency-grid">
          <div className="emergency-card">
            <div className="emergency-icon">🏦</div>
            <h3>Contact Your Bank</h3>
            <p>Immediately report unauthorized transactions</p>
            <a href="tel:18001234567" className="emergency-btn">
              Call Bank Helpline
            </a>
          </div>
          <div className="emergency-card">
            <div className="emergency-icon">🚔</div>
            <h3>Cyber Crime Portal</h3>
            <p>Report online fraud to authorities</p>
            <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" className="emergency-btn">
              Visit Portal <ExternalLink size={14} />
            </a>
          </div>
          <div className="emergency-card">
            <div className="emergency-icon">🔒</div>
            <h3>Change Passwords</h3>
            <p>Secure all potentially compromised accounts</p>
            <button className="emergency-btn">
              Security Checklist
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default DigitalSafety;
