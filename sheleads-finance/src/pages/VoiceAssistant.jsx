import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Volume2, VolumeX, Send, Bot, User, Sparkles, HelpCircle, Lightbulb, PiggyBank, ShieldAlert, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './VoiceAssistant.css';

const suggestions = [
  { text: "How can I save more money?", icon: PiggyBank },
  { text: "Analyze my spending habits", icon: Sparkles },
  { text: "Tips for budgeting", icon: Lightbulb },
  { text: "How to avoid scams?", icon: ShieldAlert },
];

const responses = {
  save: "Great question! Here are some tips to save more:\n\n1. **Track every expense** - Awareness is key\n2. **Follow the 50/30/20 rule** - 50% needs, 30% wants, 20% savings\n3. **Automate your savings** - Set up automatic transfers\n4. **Cut unnecessary subscriptions** - Review monthly bills\n5. **Cook at home more often** - Eating out adds up quickly!",
  spending: "Looking at your spending patterns:\n\n📊 Your top spending categories are:\n- Food: ₹8,500 (31%)\n- Shopping: ₹5,500 (20%)\n- Utilities: ₹4,200 (15%)\n\n💡 **Tip**: Your food spending is higher than average. Try meal planning to reduce costs!",
  budget: "Here are my top budgeting tips:\n\n1. **Set clear goals** - Know what you're saving for\n2. **Use the envelope method** - Allocate cash for each category\n3. **Review weekly** - Check your progress regularly\n4. **Plan for irregular expenses** - Birthday gifts, car maintenance\n5. **Build an emergency fund** - Aim for 3-6 months of expenses",
  scam: "Stay safe with these tips:\n\n🛡️ **Recognize scam signs:**\n- Urgent requests for money or personal info\n- Too-good-to-be-true offers\n- Pressure to act immediately\n- Unknown senders or numbers\n\n✅ **Best practices:**\n- Never share OTPs\n- Verify URLs before clicking\n- Use strong, unique passwords\n- Enable 2-factor authentication",
  overlimit: "⚠️ **Budget Alert!** You've exceeded your budget limit.\n\nHere's what I recommend:\n\n1. **Pause non-essential spending** - Focus only on necessities\n2. **Review recent purchases** - Cancel what you can\n3. **Set up spending alerts** - Get notified before overspending\n4. **Use the 24-hour rule** - Wait before any purchase\n5. **Find extra income** - Consider side hustles\n\nWould you like me to help you create a recovery plan?",
  nearinglimit: "⚡ **Heads up!** You're approaching your budget limit.\n\nProactive tips to stay on track:\n\n1. **Track remaining budget** - You have limited funds left\n2. **Prioritize essentials** - Food, bills, transport first\n3. **Avoid impulse purchases** - Stick to your shopping list\n4. **Look for free activities** - Entertainment doesn't have to cost money\n5. **Cook at home** - Save on food expenses",
  default: "I'm your financial assistant! I can help you with:\n\n💰 Saving tips and strategies\n📊 Analyzing your spending\n📝 Budget planning advice\n🛡️ Digital safety tips\n\nJust ask me anything about your finances!"
};

export default function VoiceAssistant() {
  const { state } = useApp();
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [hasShownBudgetAlert, setHasShownBudgetAlert] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      text: `Hi ${state.user.name}! 👋 I'm your personal finance assistant. How can I help you today?`,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Check budget status on mount and show proactive alert
  useEffect(() => {
    const budgetPercentage = (state.user.monthlySpent / state.user.monthlyBudget) * 100;
    
    if (!hasShownBudgetAlert && budgetPercentage >= 80) {
      setTimeout(() => {
        const isOverLimit = budgetPercentage >= 100;
        const alertText = isOverLimit 
          ? `⚠️ Alert! You've spent ₹${state.user.monthlySpent.toLocaleString()} which exceeds your ₹${state.user.monthlyBudget.toLocaleString()} budget! Let me give you some tips to get back on track.`
          : `⚡ Heads up! You've used ${Math.round(budgetPercentage)}% of your monthly budget. You have ₹${(state.user.monthlyBudget - state.user.monthlySpent).toLocaleString()} remaining. Would you like some tips to stay on track?`;
        
        const alertMessage = {
          id: Date.now(),
          type: 'assistant',
          text: alertText,
          isAlert: true,
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, alertMessage]);
        setHasShownBudgetAlert(true);
        
        // Speak the alert if voice is enabled
        if (voiceEnabled) {
          speakText(alertText, true);
        }
      }, 2000);
    }
  }, [state.user.monthlySpent, state.user.monthlyBudget, hasShownBudgetAlert, voiceEnabled]);
  
  const getResponse = (text) => {
    const lower = text.toLowerCase();
    const budgetPercentage = (state.user.monthlySpent / state.user.monthlyBudget) * 100;
    
    // Check if asking about budget/limit status
    if (lower.includes('limit') || lower.includes('over') || lower.includes('exceed') || lower.includes('budget status')) {
      if (budgetPercentage >= 100) return responses.overlimit;
      if (budgetPercentage >= 80) return responses.nearinglimit;
    }
    
    if (lower.includes('save') || lower.includes('saving')) return responses.save;
    if (lower.includes('spending') || lower.includes('analyze') || lower.includes('habit')) return responses.spending;
    if (lower.includes('budget') || lower.includes('plan')) return responses.budget;
    if (lower.includes('scam') || lower.includes('safe') || lower.includes('fraud')) return responses.scam;
    return responses.default;
  };
  
  const speakText = (text, priority = false) => {
    if (!('speechSynthesis' in window)) {
      return;
    }
    
    // Cancel any ongoing speech if this is priority
    if (priority) {
      window.speechSynthesis.cancel();
    }
    
    // Remove markdown and emojis for cleaner speech
    const cleanText = text
      .replace(/\*\*/g, '')
      .replace(/\n/g, '. ')
      .replace(/[📊💡🛡️✅⚠️⚡🎯💰📝🔥]/g, '')
      .replace(/₹/g, 'rupees ')
      .replace(/\s+/g, ' ')
      .trim();
    
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'en-IN';
    utterance.rate = 0.95;
    utterance.pitch = 1.1;
    
    // Try to get a female voice
    const voices = window.speechSynthesis.getVoices();
    const femaleVoice = voices.find(voice => 
      voice.name.includes('Female') || 
      voice.name.includes('Samantha') || 
      voice.name.includes('Victoria') ||
      voice.name.includes('Google') && voice.lang.includes('en')
    );
    if (femaleVoice) {
      utterance.voice = femaleVoice;
    }
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };
  
  const handleSend = (text = inputText, fromVoice = false) => {
    if (!text.trim()) return;
    
    // Add user message
    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: text,
      fromVoice,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);
    
    // Simulate assistant response
    setTimeout(() => {
      const response = getResponse(text);
      const assistantMessage = {
        id: Date.now() + 1,
        type: 'assistant',
        text: response,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
      
      // Automatically speak the response if voice is enabled
      if (voiceEnabled) {
        setTimeout(() => speakText(response), 300);
      }
    }, 1500);
  };
  
  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      const errorMsg = {
        id: Date.now(),
        type: 'assistant',
        text: "Sorry, voice recognition is not supported in your browser. Please try using Chrome or Edge.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
      return;
    }

    // If already listening, stop
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      return;
    }

    // Stop any ongoing speech
    stopSpeaking();
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-IN';
    
    recognition.onstart = () => {
      setIsListening(true);
      // Visual feedback that we're listening
      const listeningMsg = {
        id: 'listening-indicator',
        type: 'system',
        text: '🎤 Listening... Speak now!',
        timestamp: new Date()
      };
      setMessages(prev => [...prev.filter(m => m.id !== 'listening-indicator'), listeningMsg]);
    };
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      const isFinal = event.results[0].isFinal;
      
      // Update the listening indicator with interim results
      setMessages(prev => prev.map(m => 
        m.id === 'listening-indicator' 
          ? { ...m, text: `🎤 "${transcript}"${isFinal ? '' : '...'}` }
          : m
      ));
      
      if (isFinal) {
        // Remove listening indicator and send the message
        setMessages(prev => prev.filter(m => m.id !== 'listening-indicator'));
        handleSend(transcript, true);
      }
    };
    
    recognition.onerror = (event) => {
      setIsListening(false);
      setMessages(prev => prev.filter(m => m.id !== 'listening-indicator'));
      
      let errorText = "Sorry, I couldn't hear you clearly. Please try again.";
      if (event.error === 'no-speech') {
        errorText = "I didn't hear anything. Please tap the microphone and speak clearly.";
      } else if (event.error === 'audio-capture') {
        errorText = "No microphone found. Please check your microphone settings.";
      } else if (event.error === 'not-allowed') {
        errorText = "Microphone access denied. Please allow microphone access in your browser settings.";
      }
      
      const errorMsg = {
        id: Date.now(),
        type: 'assistant',
        text: errorText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    };
    
    recognition.onend = () => {
      setIsListening(false);
      recognitionRef.current = null;
    };
    
    recognition.start();
  };
  
  const formatMessage = (text) => {
    return text.split('\n').map((line, i) => {
      // Bold text
      line = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      return <p key={i} dangerouslySetInnerHTML={{ __html: line || '&nbsp;' }} />;
    });
  };

  const budgetPercentage = (state.user.monthlySpent / state.user.monthlyBudget) * 100;
  const isOverBudget = budgetPercentage >= 100;
  const isNearingLimit = budgetPercentage >= 80;
  
  return (
    <div className="voice-assistant-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Voice Assistant</h1>
          <p className="page-subtitle">Your personal AI finance companion</p>
        </div>
        <div className="header-controls">
          <motion.button
            className={`voice-toggle ${voiceEnabled ? 'enabled' : 'disabled'}`}
            onClick={() => {
              setVoiceEnabled(!voiceEnabled);
              if (isSpeaking) stopSpeaking();
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title={voiceEnabled ? 'Voice responses ON' : 'Voice responses OFF'}
          >
            {voiceEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </motion.button>
          <motion.div 
            className={`voice-status ${isListening ? 'listening' : ''} ${isSpeaking ? 'speaking' : ''}`}
            animate={isListening ? { scale: [1, 1.1, 1] } : isSpeaking ? { scale: [1, 1.05, 1] } : {}}
            transition={{ repeat: Infinity, duration: 1 }}
          >
            {isListening ? <Mic size={20} /> : isSpeaking ? <Volume2 size={20} /> : <MicOff size={20} />}
            <span>{isListening ? 'Listening...' : isSpeaking ? 'Speaking...' : 'Voice Ready'}</span>
          </motion.div>
        </div>
      </div>

      {/* Budget Alert Banner */}
      {(isOverBudget || isNearingLimit) && (
        <motion.div 
          className={`budget-alert-banner ${isOverBudget ? 'over' : 'warning'}`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <AlertTriangle size={20} />
          <span>
            {isOverBudget 
              ? `Budget exceeded! ₹${(state.user.monthlySpent - state.user.monthlyBudget).toLocaleString()} over limit`
              : `${Math.round(budgetPercentage)}% of budget used - ₹${(state.user.monthlyBudget - state.user.monthlySpent).toLocaleString()} remaining`
            }
          </span>
          <button onClick={() => handleSend("Give me tips for my budget situation")}>Get Tips</button>
        </motion.div>
      )}

      <div className="assistant-container">
        {/* Chat Messages */}
        <div className="messages-container">
          <AnimatePresence>
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                className={`message ${message.type} ${message.isAlert ? 'alert' : ''} ${message.fromVoice ? 'from-voice' : ''}`}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                {message.type === 'system' ? (
                  <div className="system-message">
                    <motion.div 
                      className="listening-animation"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 0.8 }}
                    >
                      <div className="pulse-ring"></div>
                      <div className="pulse-ring delay-1"></div>
                      <div className="pulse-ring delay-2"></div>
                    </motion.div>
                    <span>{message.text}</span>
                  </div>
                ) : (
                  <>
                    <div className="message-avatar">
                      {message.type === 'assistant' ? (
                        <Bot size={20} />
                      ) : (
                        <User size={20} />
                      )}
                      {message.fromVoice && <span className="voice-indicator">🎤</span>}
                    </div>
                    <div className="message-content">
                      <div className="message-text">
                        {formatMessage(message.text)}
                      </div>
                      {message.type === 'assistant' && (
                        <div className="message-actions">
                          <button 
                            className={`speak-btn ${isSpeaking ? 'speaking' : ''}`}
                            onClick={() => isSpeaking ? stopSpeaking() : speakText(message.text)}
                          >
                            {isSpeaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
                            {isSpeaking ? 'Stop' : 'Listen'}
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          
          {isTyping && (
            <motion.div 
              className="message assistant"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="message-avatar">
                <Bot size={20} />
              </div>
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </motion.div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions */}
        <div className="suggestions">
          {suggestions.map((suggestion, index) => (
            <motion.button
              key={suggestion.text}
              className="suggestion-btn"
              onClick={() => handleSend(suggestion.text)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -2 }}
            >
              <suggestion.icon size={18} />
              <span>{suggestion.text}</span>
            </motion.button>
          ))}
        </div>

        {/* Input Area */}
        <div className="input-area">
          <div className="input-container">
            <input
              type="text"
              placeholder="Ask me anything about your finances..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              className="send-btn"
              onClick={() => handleSend()}
              disabled={!inputText.trim()}
            >
              <Send size={20} />
            </button>
          </div>
          
          <motion.button
            className={`voice-btn ${isListening ? 'listening' : ''}`}
            onClick={handleVoiceInput}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={isListening ? { 
              boxShadow: ['0 0 0 0 rgba(139, 92, 246, 0.4)', '0 0 0 20px rgba(139, 92, 246, 0)']
            } : {}}
            transition={{ repeat: isListening ? Infinity : 0, duration: 1 }}
          >
            <Mic size={24} />
            <span>{isListening ? 'Listening...' : 'Tap to Speak'}</span>
          </motion.button>
        </div>
      </div>

      {/* Help Tips */}
      <div className="help-section">
        <h3>
          <HelpCircle size={18} />
          What Can I Help With?
        </h3>
        <div className="help-grid">
          <div className="help-item">
            <span className="help-icon">💰</span>
            <span>Saving strategies</span>
          </div>
          <div className="help-item">
            <span className="help-icon">📊</span>
            <span>Spending analysis</span>
          </div>
          <div className="help-item">
            <span className="help-icon">📝</span>
            <span>Budget planning</span>
          </div>
          <div className="help-item">
            <span className="help-icon">🎯</span>
            <span>Goal setting</span>
          </div>
          <div className="help-item">
            <span className="help-icon">🛡️</span>
            <span>Scam prevention</span>
          </div>
          <div className="help-item">
            <span className="help-icon">💡</span>
            <span>Money tips</span>
          </div>
        </div>
      </div>
    </div>
  );
}
