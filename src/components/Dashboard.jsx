import { useState } from 'react';
import {
  Activity,
  BookOpen,
  Coffee,
  FileText,
  HeartPulse,
  Leaf,
  MapPin,
  MessageCircle,
  Music,
  Navigation,
  Wind,
} from 'lucide-react';
import './Dashboard.css';

const NearbyPlaces = () => {
  const [locationStatus, setLocationStatus] = useState('idle');
  const [coords, setCoords] = useState(null);

  const requestLocation = () => {
    setLocationStatus('locating');
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoords({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setLocationStatus('success');
        },
        () => {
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
      <div className="nearby-card">
        <div className="nearby-icon">
          <Navigation size={26} />
        </div>
        <h4>Find Places Near You</h4>
        <p>
          {locationStatus === 'error'
            ? 'Failed to get location. Please check browser settings.'
            : 'Allow location access to discover relaxing spots and cafes nearby.'}
        </p>
        <button onClick={requestLocation}>Share Location</button>
      </div>
    );
  }

  if (locationStatus === 'locating') {
    return (
      <div className="nearby-card">
        <div className="nearby-spinner" aria-hidden="true"></div>
        <p className="nearby-locating">Locating you...</p>
      </div>
    );
  }

  return (
    <div className="nearby-list">
      <a href={getMapsLink('parks+and+nature')} target="_blank" rel="noopener noreferrer">
        <span className="nearby-list-icon">
          <MapPin size={22} />
        </span>
        <span>
          <strong>Nearby Parks & Nature</strong>
          <small>Tap to navigate</small>
        </span>
        <em>Go</em>
      </a>

      <a href={getMapsLink('relaxing+cafes')} target="_blank" rel="noopener noreferrer">
        <span className="nearby-list-icon cafe">
          <Coffee size={22} />
        </span>
        <span>
          <strong>Quiet Cafes Nearby</strong>
          <small>Tap to navigate</small>
        </span>
        <em>Go</em>
      </a>
    </div>
  );
};

const Dashboard = ({ userProfile, todayMood, openCheckin, openChatbot }) => {
  const getMoodColor = (moodId) => {
    switch (moodId) {
      case 'happy':
        return '#52B788';
      case 'angry':
        return '#F4D03F';
      case 'tired':
        return '#F4A261';
      case 'sad':
        return '#A2D2FF';
      default:
        return '#40916C';
    }
  };

  return (
    <div className="page-wrapper home-page bg-[#F8F5EE] min-h-screen px-6 py-8 relative">
      <section className="home-hero delay-2 animate-fade-in" aria-labelledby="home-hero-title">
        <div className="breathing-field" aria-hidden="true">
          <span className="breathing-ring ring-one"></span>
          <span className="breathing-ring ring-two"></span>
          <span className="floating-leaf leaf-one">
            <Leaf size={18} />
          </span>
          <span className="floating-leaf leaf-two">
            <Leaf size={14} />
          </span>
        </div>

        <div className="home-hero-logo" aria-hidden="true">
          <img src="/logo.png" alt="" />
        </div>

        <p className="home-greeting">Hi, {userProfile?.name || 'User'}</p>
        <h1 id="home-hero-title">Take one gentle pause.</h1>
        <p className="home-hero-copy">Name what you feel. Then choose one small next step.</p>

        <div className="home-hero-actions">
          <button className="hero-primary-action" onClick={openCheckin}>
            <HeartPulse size={20} />
            {todayMood ? 'Update mood' : 'Check in now'}
          </button>
          <button className="hero-secondary-action" onClick={openChatbot}>
            <MessageCircle size={20} />
            Talk it out
          </button>
        </div>

        {todayMood && (
          <div className="hero-mood-note">
            <Activity size={16} />
            <span>
              Today you checked in as <strong>{todayMood}</strong>.
            </span>
          </div>
        )}
      </section>

      {todayMood && (
        <div className="today-mood-card delay-3 animate-fade-in" style={{ backgroundColor: getMoodColor(todayMood) }}>
          <div>
            <span className="today-mood-label">
              <Activity size={18} /> Your Mood
            </span>
            <strong>{todayMood}</strong>
          </div>
          <div className="today-mood-bars" aria-hidden="true">
            {[4, 7, 3, 8, 5, 9, 6].map((h, index) => (
              <span key={index} style={{ height: `${h * 10}%` }}></span>
            ))}
          </div>
        </div>
      )}

      <div className="home-content delay-4 animate-fade-in">
        {todayMood ? (
          <>
            <section className="home-section">
              <h3>Reflection Signals</h3>
              <div className="signal-row">
                <div className="signal-card freud">
                  <span>
                    <HeartPulse size={16} /> Freud Score
                  </span>
                  <strong>80</strong>
                  <small>Demo indicator</small>
                </div>

                <div className="signal-card journal">
                  <span>
                    <FileText size={16} /> Journal
                  </span>
                  <strong>31/365</strong>
                  <small>Reflection streak</small>
                </div>
              </div>
            </section>

            <section className="home-section">
              <h3>Recommended for You</h3>
              <div className="recommendation-list">
                <a href="https://www.youtube.com/results?search_query=lofi+relaxing+music" target="_blank" rel="noopener noreferrer">
                  <span className="recommendation-icon music">
                    <Music size={22} />
                  </span>
                  <span>
                    <strong>Lo-Fi Playlist</strong>
                    <small>Calm your mind with music</small>
                  </span>
                </a>

                <a href="https://www.youtube.com/results?search_query=10+minute+guided+meditation" target="_blank" rel="noopener noreferrer">
                  <span className="recommendation-icon breath">
                    <Wind size={22} />
                  </span>
                  <span>
                    <strong>10-Min Meditation</strong>
                    <small>Breathe and reset</small>
                  </span>
                </a>

                <a href="https://www.mindful.org/how-to-start-a-mindfulness-journal/" target="_blank" rel="noopener noreferrer">
                  <span className="recommendation-icon journal">
                    <BookOpen size={22} />
                  </span>
                  <span>
                    <strong>Mindful Journaling</strong>
                    <small>Write out your thoughts</small>
                  </span>
                </a>
              </div>
            </section>

            <section className="home-section">
              <h3>Places Near You</h3>
              <NearbyPlaces />
            </section>
          </>
        ) : (
          <section className="home-section preview-section">
            <h3>Start with a small check-in</h3>
            <p>After one pause, Pak Pink Jai can suggest a reflection, a calming action, or a nearby place to reset.</p>
          </section>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
