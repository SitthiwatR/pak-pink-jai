import { useState } from 'react';
import BottomNav from './components/BottomNav';
import Dashboard from './components/Dashboard';
import MoodCheckin from './components/MoodCheckin';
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

  const renderHome = () => (
    <Dashboard
      userProfile={userProfile}
      todayMood={todayMood}
      openCheckin={() => setIsCheckingIn(true)}
      openChatbot={() => setCurrentView('chatbot')}
    />
  );

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return renderHome();
      case 'analytics':
        return <Analytics moodLogs={moodLogs} />;
      case 'chatbot':
        return <Chatbot userProfile={userProfile} onChatUpdate={setChatMessages} />;
      case 'horoscope':
        return <Horoscope todayMood={todayMood} openCheckin={() => setIsCheckingIn(true)} />;
      default:
        return renderHome();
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
    <div className="app-container">
      <div className={`app-topper ${currentView === 'chatbot' ? 'chat-mode' : ''}`}>
        <div className="app-topper-brand">
          <div className="app-topper-logo">
            <img src="/logo.png" alt="Pak Pink Jai Logo" />
          </div>
          <span>Pak Pink Jai</span>
        </div>
        <button className="app-topper-profile" aria-label="User Profile">
          <span style={{ fontSize: '1.2rem', lineHeight: 1 }}>👩🏻</span>
          <span className="app-topper-status-dot"></span>
        </button>
      </div>

      <div className="app-screen hide-scrollbar">
        {renderView()}
      </div>

      {!isCheckingIn && <BottomNav currentView={currentView} setCurrentView={attemptNavigation} />}

      {isCheckingIn && (
        <div className="app-overlay">
          <MoodCheckin onComplete={handleMoodCheckinComplete} onCancel={() => setIsCheckingIn(false)} />
        </div>
      )}

      {showChatbotExitPrompt && (
        <div className="app-modal-backdrop">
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

            <button 
              className="w-full bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-gray-700 py-3 rounded-full text-sm font-semibold transition-colors mt-1" 
              onClick={() => handleChatbotExitConfirm(null)}
            >
              Skip for now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
