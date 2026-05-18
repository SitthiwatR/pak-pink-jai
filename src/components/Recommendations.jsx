import { useState, useEffect } from 'react';
import { Wind, Music, PenTool, Navigation, Map as MapIcon, Coffee, TreePine } from 'lucide-react';
import './Recommendations.css';

const MOOD_MESSAGES = {
  happy: 'Glad you are feeling good today! Try these activities to boost your positive energy.',
  normal: 'A smooth day is a good day. Try finding a quiet corner to keep this balance.',
  stressed: 'Take a moment for yourself. Take a deep breath and keep going.',
  sad: 'It is okay to feel sad. Give yourself time to heal. We are here for you.'
};

const PLACES = [
  {
    id: 1,
    name: 'Suan Rak Health Park',
    type: 'Green Space',
    desc: 'Shady atmosphere, perfect for a breezy walk.',
    icon: TreePine,
    lat: 14.9961,
    lon: 103.1118,
    tags: ['Nature', 'Light Exercise']
  },
  {
    id: 2,
    name: 'MAGARET CHOOSE',
    type: 'Quiet Corner/Cafe',
    desc: 'Nice coffee shop with quiet reading corners.',
    icon: Coffee,
    lat: 14.9985,
    lon: 103.1130,
    tags: ['Quiet Space', 'Healing Drinks']
  },
  {
    id: 3,
    name: 'Suan Rom Buri',
    type: 'Green Space',
    desc: 'Open area with lots of big trees.',
    icon: TreePine,
    lat: 14.9920,
    lon: 103.1090,
    tags: ['Walking', 'Close to Nature']
  }
];

const Recommendations = ({ mood }) => {
  const [location, setLocation] = useState(null);
  const [locError, setLocError] = useState('');

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lon: position.coords.longitude
          });
        },
        () => {
          setLocError('Unable to get location. Using default location (Buriram).');
          setLocation({ lat: 14.9950, lon: 103.1100 });
        }
      );
    } else {
      setTimeout(() => {
        setLocError('Your browser does not support geolocation.');
        setLocation({ lat: 14.9950, lon: 103.1100 });
      }, 0);
    }
  }, []);

  const openNavigation = (lat, lon) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`;
    window.open(url, '_blank');
  };

  return (
    <div className="page-wrapper animate-fade-in recommendations-page">
      <div className="greeting-card delay-1">
        <h2 className="mb-2">Hello 🌿</h2>
        <p className="text-muted">{MOOD_MESSAGES[mood] || MOOD_MESSAGES.normal}</p>
      </div>

      <section className="section delay-2">
        <div className="section-header">
          <h3>Calming Actions</h3>
        </div>
        <div className="actions-scroll">
          <div className="action-card">
            <div className="action-icon"><Wind size={24} /></div>
            <div className="action-info">
              <h4>5-Min Deep Breathing</h4>
              <p>Relieve stress instantly</p>
            </div>
          </div>
          <div className="action-card">
            <div className="action-icon"><Music size={24} /></div>
            <div className="action-info">
              <h4>Relaxing Music</h4>
              <p>Music therapy, Nature sounds</p>
            </div>
          </div>
          <div className="action-card">
            <div className="action-icon"><PenTool size={24} /></div>
            <div className="action-info">
              <h4>Journaling</h4>
              <p>Reflect on your thoughts</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section delay-3">
        <div className="section-header">
          <h3>Nearby Relaxing Spots</h3>
          <p className="text-muted mb-3">Based on your current location</p>
        </div>

        {/* Embedded Map */}
        <div className="map-container card mb-4">
          {location ? (
            <iframe
              title="Nearby Places"
              width="100%"
              height="200"
              style={{ border: 0, borderRadius: '12px' }}
              loading="lazy"
              allowFullScreen
              src={`https://maps.google.com/maps?q=${location.lat},${location.lon}&z=14&output=embed`}
            ></iframe>
          ) : (
            <div className="map-loading">
              <MapIcon className="animate-pulse mb-2" size={32} />
              <p>Finding your location...</p>
            </div>
          )}
          {locError && <p className="error-text">{locError}</p>}
        </div>

        {/* Places List */}
        <div className="places-list">
          {PLACES.map((place) => {
            const Icon = place.icon;
            return (
              <div key={place.id} className="place-card card">
                <div className="place-header">
                  <div className="place-title">
                    <div className="place-icon-wrapper">
                      <Icon size={20} className="text-primary" />
                    </div>
                    <div>
                      <h4>{place.name}</h4>
                      <span className="place-type">{place.type}</span>
                    </div>
                  </div>
                  <button 
                    className="btn-navigate"
                    onClick={() => openNavigation(place.lat, place.lon)}
                  >
                    <Navigation size={16} /> Navigate
                  </button>
                </div>
                <p className="place-desc text-muted">{place.desc}</p>
                <div className="place-tags">
                  {place.tags.map((tag, idx) => (
                    <span key={idx} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Recommendations;
