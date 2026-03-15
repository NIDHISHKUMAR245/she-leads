import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '../components/ScrollReveal';
import {
  Plus, Search, Filter, ArrowUpRight, ArrowDownRight,
  ShoppingBag, Utensils, Car, Zap, Heart, Film, GraduationCap,
  Briefcase, X, AlertTriangle, CheckCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Transactions.css';

const categories = [
  { name: 'Food', icon: Utensils, color: '#8B5CF6' },
  { name: 'Transport', icon: Car, color: '#3B82F6' },
  { name: 'Shopping', icon: ShoppingBag, color: '#EC4899' },
  { name: 'Utilities', icon: Zap, color: '#F59E0B' },
  { name: 'Health', icon: Heart, color: '#EF4444' },
  { name: 'Entertainment', icon: Film, color: '#10B981' },
  { name: 'Education', icon: GraduationCap, color: '#6366F1' },
  { name: 'Income', icon: Briefcase, color: '#059669' },
];

const getCategoryIcon = (categoryName) => {
  const category = categories.find(c => c.name === categoryName);
  return category || { icon: ShoppingBag, color: '#6B7280' };
};

export default function Transactions() {
  const { state, dispatch } = useApp();
  const { transactions, user } = state;
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPurchaseGuidance, setShowPurchaseGuidance] = useState(false);
  const [newTransaction, setNewTransaction] = useState({
    description: '',
    amount: '',
    category: 'Food',
    type: 'expense'
  });
  
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchesSearch = t.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = filterCategory === 'all' || t.category === filterCategory;
      const matchesType = filterType === 'all' || t.type === filterType;
      return matchesSearch && matchesCategory && matchesType;
    });
  }, [transactions, searchQuery, filterCategory, filterType]);
  
  const insights = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const totalExpenses = expenses.reduce((sum, t) => sum + Math.abs(t.amount), 0);
    
    const categoryTotals = {};
    expenses.forEach(t => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Math.abs(t.amount);
    });
    
    const topCategory = Object.entries(categoryTotals)
      .sort((a, b) => b[1] - a[1])[0];
    
    const overspendingCategories = Object.entries(categoryTotals)
      .filter(([_, amount]) => amount > totalExpenses * 0.3)
      .map(([category]) => category);
    
    return {
      totalExpenses,
      topCategory: topCategory ? { name: topCategory[0], amount: topCategory[1] } : null,
      overspendingCategories
    };
  }, [transactions]);
  
  const handleAddTransaction = () => {
    const amount = parseFloat(newTransaction.amount);
    if (!amount || !newTransaction.description) return;
    
    // Check if expense might affect budget significantly
    if (newTransaction.type === 'expense' && amount > 2000) {
      setShowPurchaseGuidance(true);
      return;
    }
    
    submitTransaction();
  };
  
  const submitTransaction = () => {
    dispatch({
      type: 'ADD_TRANSACTION',
      payload: {
        ...newTransaction,
        amount: newTransaction.type === 'expense' 
          ? -Math.abs(parseFloat(newTransaction.amount))
          : Math.abs(parseFloat(newTransaction.amount))
      }
    });
    
    setNewTransaction({ description: '', amount: '', category: 'Food', type: 'expense' });
    setShowAddModal(false);
    setShowPurchaseGuidance(false);
    
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        title: '✅ Transaction Added!',
        message: `${newTransaction.type === 'income' ? '+' : '-'}₹${newTransaction.amount} for ${newTransaction.description}`,
        type: 'success'
      }
    });
  };
  
  const budgetImpact = useMemo(() => {
    const amount = parseFloat(newTransaction.amount) || 0;
    const remainingBudget = user.monthlyBudget - user.monthlySpent;
    const newRemaining = remainingBudget - amount;
    const percentImpact = (amount / remainingBudget) * 100;
    
    return {
      remaining: newRemaining,
      percentImpact,
      isSignificant: percentImpact > 20,
      affectsSavings: newRemaining < user.monthlyBudget * 0.1
    };
  }, [newTransaction.amount, user]);
  
  return (
    <div className="transactions-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">Track and manage your spending</p>
        </div>
        <motion.button
          className="btn btn-primary add-btn"
          onClick={() => setShowAddModal(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus size={20} />
          Add Transaction
        </motion.button>
      </div>

      {/* Insights Section */}
      {insights.overspendingCategories.length > 0 && (
        <motion.div 
          className="insights-card card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
        >
          <div className="insight-header">
            <AlertTriangle className="insight-icon warning" size={24} />
            <div>
              <h3>Spending Alert</h3>
              <p>You're spending more than 30% of your budget on: <strong>{insights.overspendingCategories.join(', ')}</strong></p>
            </div>
          </div>
          <div className="insight-tip">
            💡 Tip: Try setting a category-specific budget to better manage your spending.
          </div>
        </motion.div>
      )}

      {/* Filters */}
      <div className="filters-section">
        <div className="search-box">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="filter-group">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat.name} value={cat.name}>{cat.name}</option>
            ))}
          </select>
          
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Types</option>
            <option value="expense">Expenses</option>
            <option value="income">Income</option>
          </select>
        </div>
      </div>

      {/* Transaction Summary */}
      <ScrollReveal className="summary-cards" y={40}>
        <div className="summary-card income">
          <ArrowUpRight size={24} />
          <div>
            <span className="summary-label">Total Income</span>
            <span className="summary-value">
              ₹{transactions
                .filter(t => t.type === 'income')
                .reduce((sum, t) => sum + t.amount, 0)
                .toLocaleString()}
            </span>
          </div>
        </div>
        <div className="summary-card expense">
          <ArrowDownRight size={24} />
          <div>
            <span className="summary-label">Total Expenses</span>
            <span className="summary-value">
              ₹{Math.abs(transactions
                .filter(t => t.type === 'expense')
                .reduce((sum, t) => sum + t.amount, 0))
                .toLocaleString()}
            </span>
          </div>
        </div>
      </ScrollReveal>

      {/* Transaction List */}
      <ScrollReveal className="transactions-list card" y={50}>
        <AnimatePresence>
          {filteredTransactions.length === 0 ? (
            <motion.div 
              className="empty-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <span className="empty-icon">📝</span>
              <p>No transactions found</p>
            </motion.div>
          ) : (
            filteredTransactions.map((transaction, index) => {
              const category = getCategoryIcon(transaction.category);
              const CategoryIcon = category.icon;
              
              return (
                <motion.div
                  key={transaction.id}
                  className="transaction-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div 
                    className="transaction-icon"
                    style={{ background: `${category.color}15`, color: category.color }}
                  >
                    <CategoryIcon size={20} />
                  </div>
                  
                  <div className="transaction-details">
                    <span className="transaction-description">{transaction.description}</span>
                    <div className="transaction-meta">
                      <span className="transaction-category">{transaction.category}</span>
                      <span className="transaction-date">{transaction.date}</span>
                    </div>
                  </div>
                  
                  <span className={`transaction-amount ${transaction.type}`}>
                    {transaction.type === 'income' ? '+' : ''}₹{Math.abs(transaction.amount).toLocaleString()}
                  </span>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </ScrollReveal>

      {/* Add Transaction Modal */}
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
              {!showPurchaseGuidance ? (
                <>
                  <div className="modal-header">
                    <h2>Add Transaction</h2>
                    <button className="close-btn" onClick={() => setShowAddModal(false)}>
                      <X size={24} />
                    </button>
                  </div>
                  
                  <div className="modal-body">
                    <div className="type-toggle">
                      <button
                        className={`type-btn ${newTransaction.type === 'expense' ? 'active expense' : ''}`}
                        onClick={() => setNewTransaction({...newTransaction, type: 'expense'})}
                      >
                        <ArrowDownRight size={18} />
                        Expense
                      </button>
                      <button
                        className={`type-btn ${newTransaction.type === 'income' ? 'active income' : ''}`}
                        onClick={() => setNewTransaction({...newTransaction, type: 'income'})}
                      >
                        <ArrowUpRight size={18} />
                        Income
                      </button>
                    </div>
                    
                    <div className="form-group">
                      <label>Description</label>
                      <input
                        type="text"
                        placeholder="What was this for?"
                        value={newTransaction.description}
                        onChange={(e) => setNewTransaction({...newTransaction, description: e.target.value})}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Amount (₹)</label>
                      <input
                        type="number"
                        placeholder="0.00"
                        value={newTransaction.amount}
                        onChange={(e) => setNewTransaction({...newTransaction, amount: e.target.value})}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Category</label>
                      <div className="category-grid">
                        {categories.filter(c => 
                          newTransaction.type === 'income' ? c.name === 'Income' : c.name !== 'Income'
                        ).map(cat => (
                          <button
                            key={cat.name}
                            className={`category-btn ${newTransaction.category === cat.name ? 'active' : ''}`}
                            style={{ '--cat-color': cat.color }}
                            onClick={() => setNewTransaction({...newTransaction, category: cat.name})}
                          >
                            <cat.icon size={18} />
                            {cat.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="modal-footer">
                    <button className="btn btn-secondary" onClick={() => setShowAddModal(false)}>
                      Cancel
                    </button>
                    <button className="btn btn-primary" onClick={handleAddTransaction}>
                      Add Transaction
                    </button>
                  </div>
                </>
              ) : (
                /* Purchase Guidance */
                <div className="purchase-guidance">
                  <div className="guidance-icon">
                    <AlertTriangle size={48} color="#F59E0B" />
                  </div>
                  
                  <h2>Wait! Let's Think About This 🤔</h2>
                  <p className="guidance-description">
                    This purchase of <strong>₹{newTransaction.amount}</strong> for <strong>{newTransaction.description}</strong> will have a significant impact on your budget.
                  </p>
                  
                  <div className="guidance-metrics">
                    <div className="metric">
                      <span className="metric-label">Budget Impact</span>
                      <span className={`metric-value ${budgetImpact.isSignificant ? 'warning' : ''}`}>
                        {budgetImpact.percentImpact.toFixed(0)}% of remaining budget
                      </span>
                    </div>
                    <div className="metric">
                      <span className="metric-label">Remaining After</span>
                      <span className={`metric-value ${budgetImpact.affectsSavings ? 'danger' : ''}`}>
                        ₹{budgetImpact.remaining.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="guidance-suggestions">
                    <h4>💡 Suggestions</h4>
                    <ul>
                      <li>Consider if this is a need vs. a want</li>
                      <li>Can you wait and add it to next month's budget?</li>
                      <li>Look for alternatives at a lower price</li>
                      <li>Will this affect your savings goals?</li>
                    </ul>
                  </div>
                  
                  <div className="guidance-actions">
                    <button 
                      className="btn btn-secondary"
                      onClick={() => setShowPurchaseGuidance(false)}
                    >
                      Let Me Reconsider
                    </button>
                    <button 
                      className="btn btn-primary"
                      onClick={submitTransaction}
                    >
                      Proceed Anyway
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
