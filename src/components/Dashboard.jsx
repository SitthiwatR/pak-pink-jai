import React, { useState, useEffect } from 'react';
import { Search, Bell, HeartPulse, Activity, CalendarDays, Clock, Moon as MoonIcon, Plus, MapPin, Music, Coffee, BookOpen, Navigation, PlayCircle, Wind, Frown, FileText, MoreVertical } from 'lucide-react';
import './Dashboard.css';

const NearbyPlaces = () => {
  const [locationStatus, setLocationStatus] = useState('idle'); // idle, locating, success, error
  const [coords, setCoords] = useState(null);

  const requestLocation = () => {
    setLocationStatus('locating');
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoords({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setLocationStatus('success');
        },
        (error) => {
          setLocationStatus('error');
        }
      );
    } else {
      setLocationStatus('error');
    }
  };

  const getMapsLink = (query) => {
    if (coords) {
      return `https://www.google.com/maps/search/${query}/@${coords.lat},${coords.lng},14z`;
    }
    return `https://www.google.com/maps/search/${query}`;
  };

  if (locationStatus === 'idle' || locationStatus === 'error') {
    return (
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center relative overflow-hidden mb-6">
        <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 mb-4">
          <Navigation size={28} />
        </div>
        <h4 className="font-semibold text-gray-800 text-lg mb-1">Find Places Near You</h4>
        <p className="text-sm text-muted mb-6 px-4 leading-relaxed">
          {locationStatus === 'error' ? 'Failed to get location. Please check browser settings.' : 'Allow location access to discover relaxing spots and cafes nearby.'}
        </p>
        <button onClick={requestLocation} className="bg-primary text-white w-full py-3.5 rounded-full text-sm font-semibold shadow-md transition-transform hover:-translate-y-0.5">
          Share Location
        </button>
      </div>
    );
  }

  if (locationStatus === 'locating') {
    return (
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col items-center text-center mb-6">
        <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-4"></div>
        <p className="font-medium text-gray-800">Locating you...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <a href={getMapsLink("parks+and+nature")} target="_blank" rel="noopener noreferrer" style={{textDecoration: 'none'}} className="bg-white rounded-3xl p-4 shadow-sm border border-gray-50 flex items-center gap-4 hover:border-primary transition-colors cursor-pointer">
        <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-primary flex-shrink-0">
          <MapPin size={24} />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-gray-800 text-sm">Nearby Parks & Nature</h4>
          <p className="text-xs text-muted mt-1">Tap to navigate</p>
        </div>
        <div className="text-primary text-xs font-medium px-3 py-1 bg-green-50 rounded-full flex items-center gap-1">
          <Navigation size={12}/> Go
        </div>
      </a>

      <a href={getMapsLink("relaxing+cafes")} target="_blank" rel="noopener noreferrer" style={{textDecoration: 'none'}} className="bg-white rounded-3xl p-4 shadow-sm border border-gray-50 flex items-center gap-4 hover:border-primary transition-colors cursor-pointer">
        <div className="w-12 h-12 rounded-xl bg-[#F8F5EE] flex items-center justify-center text-[#8BA87C] flex-shrink-0">
          <Coffee size={24} />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-gray-800 text-sm">Quiet Cafes Nearby</h4>
          <p className="text-xs text-muted mt-1">Tap to navigate</p>
        </div>
        <div className="text-primary text-xs font-medium px-3 py-1 bg-green-50 rounded-full flex items-center gap-1">
          <Navigation size={12}/> Go
        </div>
      </a>
    </div>
  );
};

const Dashboard = ({ userProfile, todayMood, openCheckin }) => {

  const getMoodColor = (moodId) => {
    switch(moodId) {
      case 'happy': return '#52B788';
      case 'angry': return '#F4D03F';
      case 'tired': return '#F4A261';
      case 'sad': return '#A2D2FF';
      default: return '#E07A5F'; // fallback orange
    }
  };

  const today = new Date().toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div className="page-wrapper bg-[#F8F5EE] min-h-screen px-6 py-8 relative">
      
      {/* Header handled by Global Header in App.jsx */}

      <div className="flex items-center gap-4 mb-8 delay-2 animate-fade-in">
        <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white text-xl font-semibold shadow-md border-4 border-white">
          {userProfile?.name?.charAt(0).toUpperCase() || 'U'}
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Hi, {userProfile?.name || 'User'}!</h1>
          <div className="flex gap-2 mt-1">
            <span className="text-xs font-medium text-green-700 bg-green-100 px-2 py-0.5 rounded-md">⭐ Member</span>
            {todayMood && <span className="text-xs font-medium text-blue-700 bg-blue-100 px-2 py-0.5 rounded-md">💧 Checked In</span>}
          </div>
        </div>
      </div>

      <div className="relative mb-8 delay-3 animate-fade-in">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input 
          type="text" 
          placeholder="Search anything..." 
          className="w-full bg-white py-4 pl-12 pr-4 rounded-3xl shadow-sm outline-none border border-gray-100 focus:border-primary transition-all"
        />
      </div>

      {/* Mood Display / Check-in */}
      <div className="mb-8 delay-3 animate-fade-in">
        {todayMood ? (
          <div 
            className="text-white rounded-3xl p-6 shadow-lg flex items-center justify-between relative overflow-hidden"
            style={{ backgroundColor: getMoodColor(todayMood) }}
          >
            <div className="z-10 relative">
              <div className="flex items-center gap-2 opacity-90 mb-2">
                <Activity size={18} /> <span className="font-medium text-sm tracking-wide uppercase">Your Mood</span>
              </div>
              <div className="text-4xl font-bold capitalize tracking-tight">{todayMood}</div>
            </div>
            
            {/* Decorative circles and chart */}
            <div className="absolute -right-6 -bottom-8 w-40 h-40 rounded-full border-[6px] border-white opacity-10"></div>
            <div className="absolute right-8 top-1/2 -translate-y-1/2 flex items-end gap-1.5 h-12 opacity-50 z-10">
              {[4,7,3,8,5,9,6].map((h, i) => (
                <div key={i} className="w-2.5 bg-white rounded-full" style={{ height: `${h*10}%` }}></div>
              ))}
            </div>
          </div>
        ) : (
          <button 
            onClick={openCheckin}
            className="w-full bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center justify-between group hover:shadow-md transition-all text-left"
            style={{ cursor: 'pointer' }}
          >
            <div>
              <h3 className="font-semibold text-gray-800 text-lg mb-1 group-hover:text-primary transition-colors">How are you feeling?</h3>
              <p className="text-sm text-muted">Take a moment to check in.</p>
            </div>
            <div 
              className="w-14 h-14 rounded-full text-white flex items-center justify-center shadow-md transition-all flex-shrink-0 group-hover:scale-110"
              style={{ backgroundColor: '#F4A261', cursor: 'pointer' }}
            >
              <Plus size={28} />
            </div>
          </button>
        )}
      </div>

      {/* Post Check-in Content */}
      <div className="delay-4 animate-fade-in">
        {todayMood && (
          <>
            {/* Mental Health Metrics */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-gray-800 text-lg">Mental Health Metrics</h3>
                <button className="text-gray-400 hover:text-gray-600" style={{ cursor: 'pointer' }}>
                  <MoreVertical size={20} />
                </button>
              </div>
              
              <div className="flex gap-4 overflow-x-auto pb-4 snap-x hide-scrollbar" style={{ margin: '0 -24px', padding: '0 24px' }}>
                {/* Card 1: Freud Score */}
                <button 
                  className="snap-center shrink-0 p-5 text-white flex flex-col justify-between shadow-sm hover:scale-[1.02] transition-transform text-left"
                  style={{ backgroundColor: '#9BB073', borderRadius: '28px', minWidth: '150px', minHeight: '190px', cursor: 'pointer' }}
                >
                  <div className="flex items-center gap-2 font-medium text-sm">
                    <HeartPulse size={16} /> Freud Score
                  </div>
                  <div className="flex-1 flex flex-col items-center justify-center relative mt-2">
                    <svg viewBox="0 0 36 36" className="w-24 h-24">
                      <path className="text-white/30" strokeWidth="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      <path className="text-white" strokeWidth="3.5" strokeDasharray="80, 100" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-bold">80</span>
                      <span className="text-[10px] opacity-90 mt-[-2px]">Healthy</span>
                    </div>
                  </div>
                </button>

                {/* Card 3: Health Journal */}
                <button 
                  className="snap-center shrink-0 p-5 text-white flex flex-col shadow-sm hover:scale-[1.02] transition-transform text-left"
                  style={{ backgroundColor: '#998BFF', borderRadius: '28px', minWidth: '150px', minHeight: '190px', cursor: 'pointer' }}
                >
                  <div className="flex items-center gap-2 font-medium text-sm mb-1">
                    <FileText size={16} /> Journal
                  </div>
                  <div className="text-xl font-bold mb-4 tracking-wide">31/365</div>
                  <div className="grid grid-cols-6 gap-1.5 mt-auto">
                    {Array.from({length: 24}).map((_, i) => (
                      <div key={i} className={`w-3.5 h-3.5 rounded-[4px] ${[0, 1, 2, 6, 7, 12, 13, 14].includes(i) ? 'bg-white' : 'bg-white/30'}`}></div>
                    ))}
                  </div>
                </button>
              </div>
            </div>

            <h3 className="font-semibold text-gray-800 mb-4 text-lg">Recommended for You</h3>
            
            <div className="flex flex-col gap-3 mb-8">
              {/* Top Match */}
              <a href="https://www.youtube.com/results?search_query=lofi+relaxing+music" target="_blank" rel="noopener noreferrer" style={{textDecoration: 'none'}} className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-500 flex-shrink-0">
                  <Music size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-gray-800 text-sm truncate pr-2">Lo-Fi Playlist</h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700 whitespace-nowrap">98% Match</span>
                  </div>
                  <p className="text-xs text-muted truncate">Calm your mind with music</p>
                </div>
              </a>

              {/* 2nd Match */}
              <a href="https://www.youtube.com/results?search_query=10+minute+guided+meditation" target="_blank" rel="noopener noreferrer" style={{textDecoration: 'none'}} className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-500 flex-shrink-0">
                  <Wind size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-gray-800 text-sm truncate pr-2">10-Min Meditation</h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 whitespace-nowrap">85% Match</span>
                  </div>
                  <p className="text-xs text-muted truncate">Breathe and reset</p>
                </div>
              </a>

              {/* 3rd Match */}
              <a href="https://www.mindful.org/how-to-start-a-mindfulness-journal/" target="_blank" rel="noopener noreferrer" style={{textDecoration: 'none'}} className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-500 flex-shrink-0">
                  <BookOpen size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-gray-800 text-sm truncate pr-2">Mindful Journaling</h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 whitespace-nowrap">70% Match</span>
                  </div>
                  <p className="text-xs text-muted truncate">Write out your thoughts</p>
                </div>
              </a>
            </div>

            <h3 className="font-semibold text-gray-800 mb-4 text-lg">Places Near You</h3>
            
            <NearbyPlaces />
          </>
        )}
      </div>

    </div>
  );
};

export default Dashboard;
