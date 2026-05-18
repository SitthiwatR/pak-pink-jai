import React from 'react';
import { Home, BarChart2, MessageCircle, Sparkles } from 'lucide-react';

const BottomNav = ({ currentView, setCurrentView }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'chatbot', icon: MessageCircle, label: 'Chatbot' },
    { id: 'horoscope', icon: Sparkles, label: 'Horo' },
    { id: 'analytics', icon: BarChart2, label: 'Insights' }
  ];

  return (
    <div className="bottom-nav">
      {navItems.map(item => {
        const Icon = item.icon;
        const isActive = currentView === item.id;
        return (
          <button 
            key={item.id} 
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => setCurrentView(item.id)}
          >
            <div className="nav-icon-wrapper">
              <Icon size={24} />
            </div>
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;
