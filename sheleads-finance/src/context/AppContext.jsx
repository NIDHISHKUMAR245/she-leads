import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

// Get username from localStorage or default to 'User'
const getStoredUsername = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('username') || 'User';
  }
  return 'User';
};

const initialState = {
  user: {
    name: getStoredUsername(),
    level: 5,
    xp: 2350,
    xpToNextLevel: 3000,
    resilienceScore: 78,
    streak: 7,
    totalSavings: 45000,
    monthlyBudget: 50000,
    monthlySpent: 32500,
    badges: [
      { id: 1, name: 'First Savings Goal', icon: '🎯', earned: true, earnedDate: '2024-01-15' },
      { id: 2, name: 'Budget Master', icon: '📊', earned: true, earnedDate: '2024-02-01' },
      { id: 3, name: 'Smart Spender', icon: '💡', earned: true, earnedDate: '2024-02-15' },
      { id: 4, name: '7 Day Streak', icon: '🔥', earned: true, earnedDate: '2024-03-01' },
      { id: 5, name: 'Investment Starter', icon: '📈', earned: false },
      { id: 6, name: 'Emergency Fund Pro', icon: '🛡️', earned: false },
      { id: 7, name: 'Debt Free Champion', icon: '🏆', earned: false },
      { id: 8, name: 'Savings Superstar', icon: '⭐', earned: false },
    ]
  },
  transactions: [
    { id: 1, description: 'Grocery Shopping', amount: -2500, category: 'Food', date: '2024-03-08', type: 'expense' },
    { id: 2, description: 'Salary', amount: 50000, category: 'Income', date: '2024-03-01', type: 'income' },
    { id: 3, description: 'Electric Bill', amount: -1200, category: 'Utilities', date: '2024-03-05', type: 'expense' },
    { id: 4, description: 'Online Course', amount: -999, category: 'Education', date: '2024-03-06', type: 'expense' },
    { id: 5, description: 'Dinner with friends', amount: -1500, category: 'Food', date: '2024-03-07', type: 'expense' },
    { id: 6, description: 'Transportation', amount: -800, category: 'Transport', date: '2024-03-07', type: 'expense' },
    { id: 7, description: 'Shopping', amount: -3500, category: 'Shopping', date: '2024-03-08', type: 'expense' },
    { id: 8, description: 'Freelance Work', amount: 15000, category: 'Income', date: '2024-03-05', type: 'income' },
    { id: 9, description: 'Medical Expenses', amount: -2000, category: 'Health', date: '2024-03-04', type: 'expense' },
    { id: 10, description: 'Entertainment', amount: -500, category: 'Entertainment', date: '2024-03-09', type: 'expense' },
  ],
  savingsGoals: [
    { id: 1, name: 'Emergency Fund', target: 100000, current: 45000, icon: '🛡️', color: '#8B5CF6' },
    { id: 2, name: 'Vacation Fund', target: 30000, current: 12000, icon: '✈️', color: '#3B82F6' },
    { id: 3, name: 'New Laptop', target: 80000, current: 35000, icon: '💻', color: '#EC4899' },
    { id: 4, name: 'Education Fund', target: 50000, current: 20000, icon: '📚', color: '#10B981' },
  ],
  challenges: [
    { id: 1, title: 'Save ₹100 Today', description: 'Put aside ₹100 into your savings', xpReward: 50, completed: false, type: 'daily' },
    { id: 2, title: 'No Unnecessary Purchases', description: 'Avoid impulse buying for 3 days', xpReward: 150, completed: false, type: 'weekly', progress: 1, target: 3 },
    { id: 3, title: 'Track All Expenses', description: 'Log every expense for a week', xpReward: 200, completed: false, type: 'weekly', progress: 5, target: 7 },
    { id: 4, title: 'Budget Review', description: 'Review and adjust your monthly budget', xpReward: 100, completed: true, type: 'daily' },
    { id: 5, title: 'Learn About Investing', description: 'Complete an investing lesson', xpReward: 75, completed: false, type: 'daily' },
    { id: 6, title: 'Meal Prep Sunday', description: 'Prepare meals to avoid eating out', xpReward: 100, completed: false, type: 'weekly', progress: 0, target: 1 },
  ],
  notifications: [],
  pendingPurchase: null,
  voiceAssistantActive: false,
};

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      const newTransaction = {
        ...action.payload,
        id: Date.now(),
        date: new Date().toISOString().split('T')[0],
      };
      return {
        ...state,
        transactions: [newTransaction, ...state.transactions],
        user: {
          ...state.user,
          monthlySpent: action.payload.type === 'expense' 
            ? state.user.monthlySpent + Math.abs(action.payload.amount)
            : state.user.monthlySpent,
          xp: state.user.xp + 10,
        }
      };
    
    case 'UPDATE_SAVINGS_GOAL':
      return {
        ...state,
        savingsGoals: state.savingsGoals.map(goal =>
          goal.id === action.payload.id
            ? { ...goal, current: goal.current + action.payload.amount }
            : goal
        ),
        user: {
          ...state.user,
          totalSavings: state.user.totalSavings + action.payload.amount,
          xp: state.user.xp + 25,
        }
      };
    
    case 'COMPLETE_CHALLENGE':
      const challenge = state.challenges.find(c => c.id === action.payload);
      return {
        ...state,
        challenges: state.challenges.map(c =>
          c.id === action.payload ? { ...c, completed: true } : c
        ),
        user: {
          ...state.user,
          xp: state.user.xp + (challenge?.xpReward || 0),
        }
      };
    
    case 'SET_PENDING_PURCHASE':
      return {
        ...state,
        pendingPurchase: action.payload,
      };
    
    case 'CLEAR_PENDING_PURCHASE':
      return {
        ...state,
        pendingPurchase: null,
      };
    
    case 'TOGGLE_VOICE_ASSISTANT':
      return {
        ...state,
        voiceAssistantActive: !state.voiceAssistantActive,
      };
    
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [...state.notifications, { ...action.payload, id: Date.now() }],
      };
    
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload),
      };
    
    case 'LEVEL_UP':
      return {
        ...state,
        user: {
          ...state.user,
          level: state.user.level + 1,
          xp: state.user.xp - state.user.xpToNextLevel,
          xpToNextLevel: Math.floor(state.user.xpToNextLevel * 1.5),
        }
      };
    
    case 'EARN_BADGE':
      return {
        ...state,
        user: {
          ...state.user,
          badges: state.user.badges.map(badge =>
            badge.id === action.payload
              ? { ...badge, earned: true, earnedDate: new Date().toISOString().split('T')[0] }
              : badge
          ),
          xp: state.user.xp + 100,
        }
      };
    
    case 'UPDATE_USERNAME':
      return {
        ...state,
        user: {
          ...state.user,
          name: action.payload,
        }
      };
    
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  
  // Sync username from localStorage on mount
  useEffect(() => {
    const storedUsername = localStorage.getItem('username');
    if (storedUsername && storedUsername !== state.user.name) {
      dispatch({ type: 'UPDATE_USERNAME', payload: storedUsername });
    }
  }, []);
  
  // Check for level up
  useEffect(() => {
    if (state.user.xp >= state.user.xpToNextLevel) {
      dispatch({ type: 'LEVEL_UP' });
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: {
          title: '🎉 Level Up!',
          message: `Congratulations! You've reached Level ${state.user.level + 1}!`,
          type: 'success'
        }
      });
    }
  }, [state.user.xp, state.user.xpToNextLevel, state.user.level]);
  
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

export default AppContext;
