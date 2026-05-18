import React, { useState } from 'react';
import { Bell } from 'lucide-react';
import BottomNav from './components/BottomNav';
import Dashboard from './components/Dashboard';
import MoodCheckin from './components/MoodCheckin';
import Recommendations from './components/Recommendations';
import Analytics from './components/Analytics';
import Chatbot from './components/Chatbot';
import Horoscope from './components/Horoscope';
import Onboarding from './components/Onboarding';

function App() {
  const [userProfile, setUserProfile] = useState({ name: 'Mint' }); // Skip onboarding
  const [currentView, setCurrentView] = useState('home'); // home, analytics, chatbot, horoscope
  
  // Mood checkin state
  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const [todayMood, setTodayMood] = useState(null);
  const [moodLogs, setMoodLogs] = useState([]); // for analytics

  // Intercepting chatbot exit
  const [pendingNav, setPendingNav] = useState(null);
  const [showChatbotExitPrompt, setShowChatbotExitPrompt] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);

  const guessMoodFromChat = (msgs) => {
    if (!msgs || msgs.length <= 1) return 'happy';
    const allUserText = msgs.filter(m => m.sender === 'user').map(m => m.text.toLowerCase()).join(' ');
    
    if (allUserText.match(/sad|cry|bad|เศร้า|แย่|ร้องไห้|ท้อ/)) return 'sad';
    if (allUserText.match(/angry|mad|frustrated|โกรธ|หงุดหงิด|โมโห/)) return 'angry';
    if (allUserText.match(/tired|exhausted|sleep|เหนื่อย|เพลีย|ล้า/)) return 'tired';
    
    return 'happy'; // default
  };

  const guessedMood = guessMoodFromChat(chatMessages);
  const guessedMoodLabels = {
    happy: { emoji: '😊', label: 'Happy / Relaxed' },
    sad: { emoji: '😢', label: 'Sad / Down' },
    angry: { emoji: '😠', label: 'Angry / Frustrated' },
    tired: { emoji: '😮‍💨', label: 'Tired / Exhausted' },
  };

  const handleOnboardComplete = (data) => {
    setUserProfile(data);
  };

  const handleMoodCheckinComplete = (moodId) => {
    setTodayMood(moodId);
    setMoodLogs([...moodLogs, { date: new Date().toISOString(), mood: moodId }]);
    setIsCheckingIn(false);
    
    if (pendingNav) {
      setCurrentView(pendingNav);
      setPendingNav(null);
      setShowChatbotExitPrompt(false);
    }
  };

  const attemptNavigation = (targetView) => {
    if (currentView === 'chatbot' && targetView !== 'chatbot' && !todayMood) {
      setPendingNav(targetView);
      setShowChatbotExitPrompt(true);
    } else {
      setCurrentView(targetView);
    }
  };

  const handleChatbotExitConfirm = (moodId) => {
    if (moodId) {
      handleMoodCheckinComplete(moodId);
    }
    setShowChatbotExitPrompt(false);
    if (pendingNav) {
      setCurrentView(pendingNav);
      setPendingNav(null);
    }
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Dashboard userProfile={userProfile} todayMood={todayMood} openCheckin={() => setIsCheckingIn(true)} />;
      case 'analytics':
        return <Analytics moodLogs={moodLogs} />;
      case 'chatbot':
        return <Chatbot userProfile={userProfile} onChatUpdate={setChatMessages} />;
      case 'horoscope':
        return <Horoscope todayMood={todayMood} openCheckin={() => setIsCheckingIn(true)} />;
      default:
        return <Dashboard userProfile={userProfile} todayMood={todayMood} openCheckin={() => setIsCheckingIn(true)} />;
    }
  };

  if (!userProfile) {
    return (
      <div className="app-container">
        <Onboarding onComplete={handleOnboardComplete} />
      </div>
    );
  }

  return (
    <div className="app-container flex flex-col h-[100dvh]">
      
      {/* Global Top Header */}
      <div 
        className="flex items-center justify-between px-6 pt-6 pb-4 shrink-0 z-40 transition-colors"
        style={{ backgroundColor: currentView === 'chatbot' ? '#F4F9F7' : '#F8F5EE' }}
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-8 h-8 flex-shrink-0">
            <img src="/logo.png" alt="Pak Pink Jai Logo" className="w-full h-full object-contain" />
          </div>
          <span className="font-bold text-[#40916C] text-[1.1rem] tracking-tight">Pak Pink Jai</span>
        </div>
        {currentView === 'home' && (
          <button className="relative bg-white p-2 rounded-full shadow-sm cursor-pointer hover:bg-gray-50 transition-colors">
            <Bell size={18} className="text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-400 rounded-full border-2 border-white"></span>
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar relative min-h-0">
        {renderView()}
      </div>

      {!isCheckingIn && <BottomNav currentView={currentView} setCurrentView={attemptNavigation} />}

      {/* Full screen Checkin overlay */}
      {isCheckingIn && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1000, background: 'white' }}>
          <MoodCheckin onComplete={handleMoodCheckinComplete} onCancel={() => setIsCheckingIn(false)} />
        </div>
      )}

      {/* Chatbot Exit Prompt */}
      {showChatbotExitPrompt && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.4)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div className="bg-white p-6 rounded-3xl w-full max-w-sm animate-fade-in shadow-xl text-center">
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Wait a moment...</h3>
            <p className="text-sm text-muted mb-6">From our chat, I noticed you might be feeling:</p>
            
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 mb-6 inline-flex flex-col items-center min-w-[150px]">
              <span className="text-5xl mb-3">{guessedMoodLabels[guessedMood].emoji}</span>
              <span className="font-semibold text-gray-800">{guessedMoodLabels[guessedMood].label}</span>
            </div>

            <p className="text-sm font-medium text-gray-700 mb-4">Does this feel right?</p>

            <div className="flex gap-3 mb-4">
              <button onClick={() => handleChatbotExitConfirm(guessedMood)} className="flex-1 btn-primary py-3">
                Yes, it is
              </button>
              <button 
                onClick={() => { setShowChatbotExitPrompt(false); setIsCheckingIn(true); }} 
                className="flex-1 bg-white border border-gray-200 text-gray-700 py-3 rounded-full font-semibold hover:bg-gray-50 transition-colors"
              >
                No, change it
              </button>
            </div>

            <button className="text-sm font-medium text-muted w-full text-center hover:text-gray-800 mt-2" onClick={() => handleChatbotExitConfirm(null)}>
              Skip for now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
