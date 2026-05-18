import React, { useState } from 'react';
import { Sparkles, Star, Moon, Sun, ShieldQuestion, Heart, Zap, CloudRain, Palette, HeartPulse } from 'lucide-react';
import './Horoscope.css';

const TAROT_CARDS = [
  { 
    id: 1, title: 'The Fool', 
    desc: "New beginnings and taking risks. If you draw this card, the new path you're on may be risky, but it's a risk you're ready to embrace. Take a leap of faith.", 
    affirmation: "I am fearless and open to the beautiful unknowns of life.",
    action: "Try one new thing today, even something as small as taking a different route or trying a new drink.",
    imgUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/90/RWS_Tarot_00_Fool.jpg', colors: ['#F4A261', '#E76F51'], icon: Sun 
  },
  { 
    id: 2, title: 'The Magician', 
    desc: 'Ambition and action. This card signifies that you are highly capable. Whatever you wish to achieve, go for it fully. Your inner fire matches your abilities.', 
    affirmation: "I have the power and tools I need to create the life I desire.",
    action: "Take one concrete step towards a goal you've been putting off.",
    imgUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/de/RWS_Tarot_01_Magician.jpg', colors: ['#2A9D8F', '#264653'], icon: Zap 
  },
  { 
    id: 3, title: 'The High Priestess', 
    desc: 'Intelligence and intuition. It represents a highly talented person who keeps their wisdom hidden within, presenting a calm and mysterious exterior to the world.', 
    affirmation: "I trust my intuition and the inner wisdom that guides me.",
    action: "Spend 5 minutes in pure silence today, just listening to your own breath and thoughts.",
    imgUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/88/RWS_Tarot_02_High_Priestess.jpg', colors: ['#457B9D', '#1D3557'], icon: Moon 
  },
  { 
    id: 4, title: 'The Sun', 
    desc: 'Success, brightness, and abundance are yours today. Let your true self shine through and enjoy the positive energy surrounding you.', 
    affirmation: "I radiate positivity, and I am worthy of all the happiness coming my way.",
    action: "Step outside and let the sunlight touch your skin for a few minutes.",
    imgUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/17/RWS_Tarot_19_Sun.jpg', colors: ['#E9C46A', '#F4A261'], icon: Sun 
  },
  { 
    id: 5, title: 'The Star', 
    desc: 'Hope and inspiration. Trust that the universe is guiding you toward peace, fulfillment, and emotional healing.', 
    affirmation: "I am deeply connected to the universe, and my future is bright.",
    action: "Write down three things you are looking forward to this week.",
    imgUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/db/RWS_Tarot_17_Star.jpg', colors: ['#A8DADC', '#457B9D'], icon: Star 
  },
  { 
    id: 6, title: 'The Lovers', 
    desc: 'Harmony and connection. Focus on the relationships around you that bring joy, balance, and deep emotional bonds.', 
    affirmation: "I attract loving, supportive, and balanced relationships into my life.",
    action: "Send a warm message of appreciation to someone you care about today.",
    imgUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/db/RWS_Tarot_06_Lovers.jpg', colors: ['#FFAFCC', '#FFB5A7'], icon: Heart 
  },
  {
    id: 7, title: 'The Empress',
    desc: 'Nurturing, abundance, and creativity. A time for growth and caring for yourself and others. Embrace the beauty around you.',
    affirmation: "I am surrounded by love, beauty, and endless abundance.",
    action: "Treat yourself to something comforting, like a warm bath, your favorite tea, or a nourishing meal.",
    imgUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d2/RWS_Tarot_03_Empress.jpg', colors: ['#81B29A', '#F2CC8F'], icon: Heart
  },
  {
    id: 8, title: 'The Emperor',
    desc: 'Structure, stability, and authority. You are in control of your destiny. Focus on organization and taking charge of your life.',
    affirmation: "I am confident, grounded, and capable of leading my own life.",
    action: "Organize one small space in your room or make a clear, simple plan for tomorrow.",
    imgUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/RWS_Tarot_04_Emperor.jpg', colors: ['#E07A5F', '#3D405B'], icon: ShieldQuestion
  },
  {
    id: 9, title: 'The Chariot',
    desc: 'Willpower, determination, and success. You are moving forward with purpose. Stay focused and you will overcome any obstacles.',
    affirmation: "I am driven, focused, and moving toward my goals with unstoppable momentum.",
    action: "Write down your biggest current goal and the very next tiny step you need to take.",
    imgUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/RWS_Tarot_07_Chariot.jpg', colors: ['#3D405B', '#81B29A'], icon: Zap
  },
  {
    id: 10, title: 'Strength',
    desc: 'Courage, patience, and inner power. You have the emotional resilience to handle whatever comes your way with grace and kindness.',
    affirmation: "I possess the inner strength and patience to face any challenge with grace.",
    action: "When faced with a stressful moment today, take a deep breath and consciously choose a kind response.",
    imgUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/f5/RWS_Tarot_08_Strength.jpg', colors: ['#F2CC8F', '#E07A5F'], icon: HeartPulse
  },
  {
    id: 11, title: 'The Moon',
    desc: 'Intuition, dreams, and the subconscious. Pay attention to your feelings today. Trust your inner voice when things seem unclear.',
    affirmation: "I trust my inner voice and intuition to guide me through uncertainty.",
    action: "Spend a few minutes journaling your raw feelings before going to sleep tonight.",
    imgUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/7f/RWS_Tarot_18_Moon.jpg', colors: ['#457B9D', '#1D3557'], icon: Moon
  },
  {
    id: 12, title: 'The World',
    desc: 'Completion, integration, and accomplishment. A major cycle is coming to a successful end. Celebrate your achievements and growth.',
    affirmation: "I am whole, complete, and exactly where I need to be in my journey.",
    action: "Acknowledge and celebrate one thing you have successfully accomplished or overcome recently.",
    imgUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/ff/RWS_Tarot_21_World.jpg', colors: ['#2A9D8F', '#E9C46A'], icon: Star
  }
];

const Horoscope = ({ todayMood, openCheckin }) => {
  const [activeTab, setActiveTab] = useState('tarot'); // 'tarot' or 'colors'
  const [pickedCard, setPickedCard] = useState(null);
  const [isFlipping, setIsFlipping] = useState(false);

  const handlePickCard = () => {
    if (pickedCard) return;
    setIsFlipping(true);
    setTimeout(() => {
      const randomCard = TAROT_CARDS[Math.floor(Math.random() * TAROT_CARDS.length)];
      setPickedCard(randomCard);
      setIsFlipping(false);
    }, 800);
  };

  const ResultIcon = pickedCard?.icon || Star;

  return (
    <div className="page-wrapper animate-fade-in horoscope-page bg-[#F8F5EE] min-h-screen p-6">
      <div className="text-center mb-6">
        <Sparkles size={40} className="text-primary mx-auto mb-2 delay-1" />
        <h2 className="delay-2 text-2xl font-semibold text-gray-800">Daily Tarot</h2>
      </div>

      <div className="tab-content animate-fade-in">
          
          <p className="text-muted text-center mb-6">
            {pickedCard ? (todayMood ? 'Your daily guidance' : 'Reveal your guidance') : 'Pick a card to reveal your fortune today'}
          </p>

          {!pickedCard && (
            <div className="cards-container">
              {[1, 2, 3].map((num) => (
                <div 
                  key={num} 
                  className={`tarot-card back ${isFlipping ? 'flipping' : ''}`}
                  onClick={handlePickCard}
                  style={{ animationDelay: `${num * 0.1}s`, cursor: 'pointer' }}
                >
                  <div className="card-pattern">
                    <Sparkles size={16} className="card-pattern-icon" />
                    <ShieldQuestion size={36} className="card-pattern-icon" />
                    <Star size={16} className="card-pattern-icon" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {pickedCard && !isFlipping && (
            <div className="horoscope-card animate-fade-in border-0 flex flex-col items-center">
              
              {/* Show the Card Image prominently */}
              <div className="rounded-xl overflow-hidden shadow-xl mb-6 border-4 border-white" style={{ maxWidth: '200px' }}>
                <img src={pickedCard.imgUrl} alt={pickedCard.title} className="w-full h-auto block" />
              </div>

              {!todayMood ? (
                /* Ask for check-in before revealing meaning */
                <div className="bg-white p-6 rounded-3xl w-full shadow-md text-center border-t-4" style={{ borderColor: pickedCard.colors[0] }}>
                  <h3 className="mb-2 text-xl font-bold" style={{ color: pickedCard.colors[1] }}>{pickedCard.title}</h3>
                  <div className="bg-gray-50 p-4 rounded-2xl mt-4 border border-gray-100">
                    <HeartPulse size={28} className="text-[#8BA87C] mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-4 font-medium">To reveal the universe's message,<br/>please check-in your mood today.</p>
                    <button className="btn-primary w-full shadow-sm py-3" onClick={openCheckin}>
                      Check-in my Mood <Heart size={16} className="ml-1 inline"/>
                    </button>
                  </div>
                </div>
              ) : (
                /* Reveal the meaning in a nice box */
                <div className="bg-white p-6 rounded-3xl w-full shadow-md text-center border-2" style={{ borderColor: pickedCard.colors[0] }}>
                  <h3 className="mb-4 text-2xl font-bold tracking-wide" style={{ color: pickedCard.colors[1] }}>{pickedCard.title}</h3>
                  
                  <div className="bg-orange-50/50 p-4 rounded-2xl mb-4">
                    <p className="text-gray-700 leading-relaxed text-sm md:text-base font-medium">
                      {pickedCard.desc}
                    </p>
                  </div>

                  <div className="space-y-3 text-left">
                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                      <div className="flex items-center gap-2 mb-1">
                        <Sparkles size={16} style={{ color: pickedCard.colors[0] }} />
                        <h4 className="font-semibold text-gray-800 text-sm">Daily Affirmation</h4>
                      </div>
                      <p className="text-sm text-gray-600 italic">"{pickedCard.affirmation}"</p>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                      <div className="flex items-center gap-2 mb-1">
                        <HeartPulse size={16} style={{ color: pickedCard.colors[1] }} />
                        <h4 className="font-semibold text-gray-800 text-sm">Mindful Action</h4>
                      </div>
                      <p className="text-sm text-gray-600">{pickedCard.action}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
    </div>
  );
};

export default Horoscope;
