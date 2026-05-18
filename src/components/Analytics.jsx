import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Smile, Meh, Frown, HeartPulse, ArrowLeft, Activity, Target, MoreHorizontal } from 'lucide-react';

const MOCK_MONTH_DATA = Array.from({ length: 30 }, (_, i) => {
  const rand = Math.random();
  if (rand > 0.7) return 'happy';
  if (rand > 0.4) return 'normal';
  if (rand > 0.2) return 'tired';
  return 'sad';
});

const getMoodStyle = (mood) => {
  switch(mood) {
    case 'happy': return { bg: '#D8F3DC', border: '#B7E4C7', icon: 'text-[#40916C]' };
    case 'normal': return { bg: '#EAEFE8', border: '#D3DFCE', icon: 'text-[#6A8A5C]' };
    case 'tired': return { bg: '#FFEEDD', border: '#FFDDBB', icon: 'text-[#E07A5F]' };
    case 'sad': return { bg: '#FFDFD3', border: '#FFC4B2', icon: 'text-[#D55A44]' };
    default: return { bg: '#F8F9FA', border: '#E9ECEF', icon: 'text-gray-400' };
  }
};

const getMoodIcon = (mood, customClass) => {
  switch(mood) {
    case 'happy': return <Smile size={24} className={customClass || "text-green-500"} />;
    case 'normal': return <Meh size={24} className={customClass || "text-green-600"} />;
    case 'tired': return <Meh size={24} className={customClass || "text-orange-400"} />;
    case 'sad': return <Frown size={24} className={customClass || "text-red-400"} />;
    default: return <Smile size={24} className={customClass || "text-gray-400"} />;
  }
};

const Analytics = () => {
  const [selectedDetail, setSelectedDetail] = useState(null);

  // If a detail is selected, show the full-page drill-down view
  if (selectedDetail) {
    return (
      <div className="page-wrapper animate-fade-in bg-[#F8F5EE] min-h-screen">
        {/* Header with Back Button */}
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => setSelectedDetail(null)} 
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-gray-800 hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 tracking-tight">{selectedDetail.title}</h2>
            <p className="text-sm text-muted capitalize">{selectedDetail.type} Overview</p>
          </div>
        </div>

        {/* Overview Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm mb-6 animate-fade-in delay-1">
          <div className="flex flex-col items-center justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center shadow-sm border border-gray-100 mb-4 scale-110">
              {selectedDetail.score 
                ? <span className="text-3xl font-bold text-primary">{selectedDetail.score}</span>
                : getMoodIcon(selectedDetail.mood)}
            </div>
            <h3 className="text-xl font-bold text-gray-800 capitalize">
              {selectedDetail.mood ? `${selectedDetail.mood} Mood` : 'Good Progress'}
            </h3>
            <p className="text-center text-muted mt-2 text-sm">{selectedDetail.note}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-6">
             <div className="bg-green-50/50 border border-green-100 p-4 rounded-2xl flex flex-col items-center text-center">
                 <Activity size={20} className="text-green-500 mb-2" />
                 <span className="text-green-700 text-xl font-bold">{selectedDetail.score || '85%'}</span>
                 <p className="text-xs text-green-600 mt-1">Positivity Rate</p>
             </div>
             <div className="bg-orange-50/50 border border-orange-100 p-4 rounded-2xl flex flex-col items-center text-center">
                 <Target size={20} className="text-orange-400 mb-2" />
                 <span className="text-orange-700 text-xl font-bold">Low</span>
                 <p className="text-xs text-orange-600 mt-1">Stress Level</p>
             </div>
          </div>
        </div>

        {/* Detailed Timeline / Factors Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm animate-fade-in delay-2 mb-8">
          <h3 className="font-semibold text-gray-800 mb-4">Key Factors</h3>
          <ul className="space-y-4">
             <li className="flex items-start gap-3">
               <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center shrink-0 mt-0.5">
                 <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
               </div>
               <div>
                 <p className="text-sm font-medium text-gray-800">Physical Activity</p>
                 <p className="text-xs text-muted">You recorded exercising which boosted your mood.</p>
               </div>
             </li>
             <li className="flex items-start gap-3">
               <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center shrink-0 mt-0.5">
                 <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
               </div>
               <div>
                 <p className="text-sm font-medium text-gray-800">Good Sleep</p>
                 <p className="text-xs text-muted">8 hours of sleep recorded.</p>
               </div>
             </li>
             <li className="flex items-start gap-3">
               <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center shrink-0 mt-0.5">
                 <div className="w-2.5 h-2.5 rounded-full bg-orange-400"></div>
               </div>
               <div>
                 <p className="text-sm font-medium text-gray-800">Work Stress</p>
                 <p className="text-xs text-muted">A slight spike in stress during afternoon hours.</p>
               </div>
             </li>
          </ul>
        </div>
      </div>
    );
  }

  // Main Analytics View
  return (
    <div className="page-wrapper animate-fade-in bg-[#F8F5EE] min-h-screen">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-3xl font-semibold text-gray-800 tracking-tight">Freud Score</h2>
          <p className="text-muted mt-1">See your mental score insights</p>
        </div>
        <button className="w-10 h-10 rounded-full bg-white text-primary border border-gray-100 flex items-center justify-center shadow-sm hover:bg-green-50 transition-colors">
          <HelpCircle size={20} />
        </button>
      </div>

      {/* Bar Chart Section */}
      <div className="bg-white rounded-3xl p-6 shadow-sm mb-6 delay-1 animate-fade-in">
        <div className="flex justify-between items-center mb-6 text-sm">
          <div className="flex gap-4">
            <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#8BA87C]"></span> Positive</div>
            <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#E07A5F]"></span> Negative</div>
          </div>
          <button className="flex items-center gap-1 bg-gray-50 px-3 py-1 rounded-full text-gray-600 border border-gray-100">
            Monthly <ChevronDown size={14} />
          </button>
        </div>

        <div className="flex items-end justify-between h-40 gap-1 pb-2 border-b border-gray-100 relative">
          {/* Mock Bars */}
          {[60, 40, 80, 70, 90, 50, 60, 30, 40, 70, 85, 45, 60].map((h, i) => (
            <div 
              key={i} 
              onClick={() => setSelectedDetail({ type: 'week', title: `Week ${i + 1} Insights`, score: h, note: 'You had a highly productive week. Your stress levels were well managed.' })}
              className="flex-1 max-w-[12px] h-full flex flex-col justify-end bg-gray-50 rounded-full overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
            >
              <div 
                className="w-full rounded-full transition-all" 
                style={{ 
                  height: `${h}%`, 
                  backgroundColor: h > 50 ? '#8BA87C' : '#E07A5F' 
                }}
              ></div>
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-muted mt-2">
          <span>09 Jan</span>
          <span>09 Feb</span>
        </div>
      </div>

      {/* Mood History (Weekly) */}
      <div className="bg-white rounded-3xl p-6 shadow-sm mb-6 delay-2 animate-fade-in">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-gray-800">Mood History</h3>
          <div className="text-gray-400 hover:text-gray-600 cursor-pointer p-1">
            <MoreHorizontal size={20} />
          </div>
        </div>
        <div className="flex justify-between">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
            const mockMoods = ['happy', 'happy', 'sad', 'happy', 'tired', 'normal', 'happy'];
            const currentMood = mockMoods[i];
            const moodStyle = getMoodStyle(currentMood);
            return (
              <div 
                key={i} 
                onClick={() => setSelectedDetail({ type: 'day', title: `${day}day Overview`, mood: currentMood, note: `You felt ${currentMood} on this day. It was a good day overall.` })}
                className="flex flex-col items-center gap-2 cursor-pointer hover:scale-105 transition-transform"
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center shadow-sm border border-transparent"
                  style={{ backgroundColor: moodStyle.bg, borderColor: moodStyle.border }}
                >
                  {getMoodIcon(currentMood, moodStyle.icon)}
                </div>
                <span className="text-xs text-muted">{day}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Monthly Calendar View */}
      <div className="bg-white rounded-3xl p-6 shadow-sm mb-6 delay-3 animate-fade-in">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-gray-800">This Month</h3>
          <span className="text-sm text-primary font-medium">31/31 Days</span>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {MOCK_MONTH_DATA.map((mood, i) => {
            const moodStyle = getMoodStyle(mood);
            return (
              <div 
                key={i} 
                onClick={() => setSelectedDetail({ type: 'day', title: `Day ${i + 1} Details`, mood: mood, note: `Daily log details for day ${i + 1}. You recorded feeling ${mood}.` })}
                className="aspect-square rounded-lg flex items-center justify-center shadow-sm border border-transparent cursor-pointer hover:scale-105 transition-transform"
                style={{ backgroundColor: moodStyle.bg, borderColor: moodStyle.border }}
                title={`Day ${i+1}: ${mood}`}
              >
                <div className="scale-75">
                  {getMoodIcon(mood, moodStyle.icon)}
                </div>
              </div>
            )
          })}
        </div>
        <p className="text-xs text-center text-muted mt-4">You had a mostly positive month!</p>
      </div>

      {/* Recommendations button from screenshot */}
      <div className="bg-white rounded-3xl p-4 shadow-sm flex items-center justify-between delay-3 animate-fade-in mb-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center text-primary">
            <HeartPulse size={16} />
          </div>
          <span className="font-medium text-gray-800">Recommendations</span>
        </div>
        <div className="flex items-center gap-2 text-muted text-sm">
          78+ <ChevronDown size={16} className="-rotate-90" />
        </div>
      </div>
    </div>
  );
};

export default Analytics;
