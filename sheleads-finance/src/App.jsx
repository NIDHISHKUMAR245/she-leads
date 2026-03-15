import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import SavingsGoals from './pages/SavingsGoals';
import Challenges from './pages/Challenges';
import Achievements from './pages/Achievements';
import VoiceAssistant from './pages/VoiceAssistant';
import DigitalSafety from './pages/DigitalSafety';
import Settings from './pages/Settings';
import './App.css';
import './styles/GameAnimations.css';

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/savings" element={<SavingsGoals />} />
            <Route path="/challenges" element={<Challenges />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/assistant" element={<VoiceAssistant />} />
            <Route path="/safety" element={<DigitalSafety />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;

