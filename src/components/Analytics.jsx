import { useState } from 'react';
import { HelpCircle, Sparkles, Activity, Target, Flame, CalendarCheck, TrendingUp, CheckCircle2, History } from 'lucide-react';

const Analytics = () => {
  const [showHistory, setShowHistory] = useState(false);
  
  // Mock metrics
  const completionRate = 85;
  const currentStreak = 5;

  return (
    <div className="page-wrapper animate-fade-in bg-[#F8F5EE] min-h-screen">
      {/* Personalized Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-3xl font-semibold text-gray-800 tracking-tight">Mint's Weekly Review</h2>
          <p className="text-muted mt-1">You've had a solid week of tracking!</p>
        </div>
        <button className="w-10 h-10 rounded-full bg-white text-primary border border-gray-100 flex items-center justify-center shadow-sm hover:bg-green-50 transition-colors">
          <HelpCircle size={20} />
        </button>
      </div>

      {/* Habit & Consistency Section */}
      <h3 className="font-semibold text-gray-800 mb-3 px-1">Habit & Consistency</h3>
      <div className="grid grid-cols-2 gap-4 mb-8">
        {/* Completion Ring */}
        <div className="glass-card rounded-3xl p-5 flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 mb-3">
            <svg viewBox="0 0 36 36" className="w-full h-full">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#EAEFE8"
                strokeWidth="3.5"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#40916C"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="animate-dasharray"
                style={{ '--dash-offset': 100 - completionRate }}
              />
              {/* Foolproof SVG Text centered and perfectly horizontal */}
              <text x="18" y="18" textAnchor="middle" dominantBaseline="central" fill="#40916C" fontSize="10" fontWeight="bold">
                {completionRate}%
              </text>
            </svg>
          </div>
          <span className="text-sm font-medium text-gray-700">Tracked</span>
          <span className="text-xs text-muted">This Month</span>
        </div>

        {/* Streak Counter */}
        <div className="glass-card rounded-3xl p-5 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center mb-3">
            <Flame size={32} className="text-orange-500" />
          </div>
          <span className="text-2xl font-bold text-gray-800 leading-none">{currentStreak} Days</span>
          <span className="text-sm font-medium text-gray-700 mt-1">Current Streak</span>
        </div>
      </div>

      {/* Mood Trends Section */}
      <div className="flex justify-between items-center mb-3 px-1">
        <h3 className="font-semibold text-gray-800">Mood Trends</h3>
        <button 
          onClick={() => setShowHistory(!showHistory)}
          className="text-primary text-sm font-medium flex items-center gap-1 hover:text-green-700"
        >
          <History size={16} />
          {showHistory ? 'Hide History' : 'Old History'}
        </button>
      </div>

      {showHistory && (
        <div className="glass-card rounded-3xl p-6 shadow-sm mb-6 animate-fade-in">
          <div className="flex justify-between items-center mb-4">
             <h3 className="font-semibold text-gray-800 text-sm">Past Month History</h3>
             <span className="text-[10px] text-primary font-bold bg-green-50 px-2 py-1 rounded-full">30 Days</span>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 30 }).map((_, i) => {
              // Smooth, mock data distribution for the month
              const rand = (i * 13) % 10; 
              let mood = 'happy';
              if (rand > 8) mood = 'sad';
              else if (rand > 6) mood = 'tired';
              else if (rand > 3) mood = 'normal';
              
              const emoji = mood === 'happy' ? '😊' : mood === 'sad' ? '😢' : mood === 'tired' ? '😮‍💨' : '😐';
              const bg = mood === 'happy' ? 'bg-[#D8F3DC]' : mood === 'sad' ? 'bg-[#FFDFD3]' : mood === 'tired' ? 'bg-[#FFEEDD]' : 'bg-[#EAEFE8]';

              return (
                <div key={i} className={`aspect-square rounded-xl flex items-center justify-center shadow-sm ${bg} hover:scale-105 transition-transform cursor-pointer`}>
                   <span className="text-sm">{emoji}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}



      <div className="grid grid-cols-2 gap-4 mb-8 delay-1 animate-fade-in">
        <div className="glass-card rounded-3xl p-5 flex flex-col justify-between">
          <div className="flex flex-col mb-4">
            <span className="text-[10px] text-muted uppercase tracking-wider font-semibold">7-Day Trajectory</span>
            <span className="text-xs font-bold text-green-600 flex items-center gap-1 mt-0.5">
              <TrendingUp size={14} /> +20% Improved
            </span>
          </div>
          
          {/* Smooth Line Chart */}
          <div className="h-16 w-full relative mt-2">
             <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="w-full h-full overflow-visible">
               <defs>
                 <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="0%" stopColor="#40916C" stopOpacity="0.4" />
                   <stop offset="100%" stopColor="#D8F3DC" stopOpacity="0" />
                 </linearGradient>
               </defs>
               <path d="M0,30 C10,30 15,25 25,25 C35,25 40,28 50,20 C60,12 70,22 80,10 C90,-2 95,5 100,5" fill="none" stroke="#40916C" strokeWidth="2.5" strokeLinecap="round" />
               <path d="M0,30 C10,30 15,25 25,25 C35,25 40,28 50,20 C60,12 70,22 80,10 C90,-2 95,5 100,5 L100,40 L0,40 Z" fill="url(#lineGrad)" />
               <circle cx="100" cy="5" r="3" fill="#FFFFFF" stroke="#40916C" strokeWidth="1.5" />
             </svg>
          </div>
          <div className="flex justify-between text-[10px] text-muted mt-1 px-0.5">
             <span>M</span>
             <span>S</span>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-5 flex flex-col justify-between">
          <div className="flex flex-col mb-4">
            <span className="text-[10px] text-muted uppercase tracking-wider font-semibold">Past Success</span>
            <span className="text-xs font-bold text-primary flex items-center gap-1 mt-0.5">
              4/5 Completed
            </span>
          </div>
          <div className="flex flex-col flex-1 mt-2 space-y-2.5">
            <div className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-green-500 shrink-0 mt-0.5" />
              <span className="text-[11px] text-gray-700 font-medium leading-tight">Short Breathing (3m)</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-green-500 shrink-0 mt-0.5" />
              <span className="text-[11px] text-gray-700 font-medium leading-tight">Naming Emotions</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-green-500 shrink-0 mt-0.5" />
              <span className="text-[11px] text-gray-700 font-medium leading-tight">10 Min Walk</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action & Outcome Section */}
      <h3 className="font-semibold text-gray-800 mb-3 px-1">AI Insights</h3>
      <div className="glow-border glass-card rounded-3xl p-6 mb-6 delay-2 animate-fade-in">
        <div className="flex items-start gap-4">
           <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center shrink-0">
             <Sparkles size={24} className="text-purple-500" />
           </div>
           <div>
             <h4 className="font-semibold text-gray-800 mb-1">What works for you</h4>
             <p className="text-sm text-gray-700 leading-relaxed">
               Practicing <span className="font-semibold">Short Breathing</span> helps! You make simple things to be your better self.
             </p>
           </div>
        </div>
      </div>

    </div>
  );
};

export default Analytics;
