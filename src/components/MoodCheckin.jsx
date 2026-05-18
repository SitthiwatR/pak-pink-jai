import React, { useState } from 'react';
import { Frown, Meh, Smile, Star, ArrowLeft, X, ArrowUpRight } from 'lucide-react';
import './MoodCheckin.css';

const MOOD_LIST = [
  { id: 'happy', value: 4, label: 'Happy', icon: Smile, color: '#2B9348', bg: '#D8F3DC', 
       emotions: ['Relaxed', 'Comfortable', 'Cheerful', 'Satisfied', 'Chill', 'Warm'] },
  { id: 'angry', value: 1, label: 'Angry', icon: Frown, color: '#D90429', bg: '#FFF3B0',
       emotions: ['Frustrated', 'Annoyed', 'Furious', 'Irritated', 'Mad', 'Upset'] },
  { id: 'tired', value: 2, label: 'Tired', icon: Meh, color: '#E07A5F', bg: '#FFD6A5',
       emotions: ['Exhausted', 'Sleepy', 'Burnt out', 'Drained', 'Lazy', 'Sluggish'] },
  { id: 'sad', value: 1, label: 'Sad', icon: Frown, color: '#3A86FF', bg: '#A2D2FF',
       emotions: ['Lonely', 'Depressed', 'Hurt', 'Disappointed', 'Gloomy', 'Lost'] }
];

const CONTEXTS = ['At Home', 'At Work', 'Commuting', 'Weather', 'Friends/Family', 'Social Media', 'Finances', 'Health', 'Relationship'];

const MoodCheckin = ({ onComplete, onCancel }) => {
  const [step, setStep] = useState(1);
  const [moodIndex, setMoodIndex] = useState(0); 
  const [selectedEmotions, setSelectedEmotions] = useState([]);
  const [selectedContexts, setSelectedContexts] = useState([]);
  const [note, setNote] = useState('');

  const currentMood = MOOD_LIST[moodIndex];
  const Icon = currentMood.icon;

  const toggleSelection = (item, list, setList) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else onComplete(currentMood.id);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className={`mood-checkin-wrapper animate-fade-in step-${step}`} style={{ backgroundColor: step > 1 ? currentMood.bg : '#FAFAFA' }}>
      
      {/* Top Bar */}
      <div className="top-bar delay-1" style={{ padding: '0 16px' }}>
        {step > 1 ? (
          <button className="icon-btn-rounded" onClick={handleBack}><ArrowLeft size={20} /></button>
        ) : (
          <div></div> // Spacer
        )}
        <div className="top-bar-title"></div>
        <button className="icon-btn-rounded" onClick={onCancel}><X size={20} /></button>
      </div>

      {/* Step 1: 2x2 Grid Mood Selection */}
      {step === 1 && (
        <div className="step-content animate-fade-in">
          <div className="logo-container text-center mt-2 flex flex-col items-center justify-center">
            <div className="w-16 h-16 flex items-center justify-center mb-2">
              <img src="/logo.png" alt="Pak Pink Jai Logo" className="w-full h-full object-contain" />
            </div>
            <span className="font-bold text-[#40916C] text-lg tracking-tight mb-2">Pak Pink Jai</span>
          </div>
          <div className="greeting mb-6 text-left">
            <h2>How do you describe your <br/><b>Feeling today?</b></h2>
          </div>

          <div className="mood-grid circle-grid">
            {MOOD_LIST.map((mood, idx) => {
              const MoodIcon = mood.icon;
              const isSelected = idx === moodIndex;
              return (
                <button 
                  key={mood.id}
                  className={`mood-circle-btn ${isSelected ? 'active' : ''}`}
                  style={{ 
                    backgroundColor: mood.bg,
                    borderColor: isSelected ? mood.color : 'transparent',
                    color: mood.color,
                    boxShadow: isSelected ? `0 8px 24px ${mood.color}40` : '0 4px 12px rgba(0,0,0,0.05)'
                  }}
                  onClick={() => setMoodIndex(idx)}
                >
                  <MoodIcon size={56} strokeWidth={1.5} />
                  <span className="mood-circle-label">{mood.label}</span>
                </button>
              );
            })}
          </div>

          <div className="bottom-action mt-auto mb-4" style={{ width: '100%' }}>
            <button className="btn-primary w-full" onClick={() => setStep(2)}>
              Continue
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Select Emotions */}
      {step === 2 && (
        <div className="step-content animate-fade-in">
          <div className="mood-display-area small">
            <div className="mood-blob small" style={{ backgroundColor: 'rgba(255,255,255,0.6)', color: currentMood.color }}>
              <Icon size={64} strokeWidth={1.5} />
            </div>
          </div>

          <div className="question-header text-center mt-4 mb-6">
            <h2>What best describes<br/>this mood?</h2>
            <p className="text-muted mt-2 text-sm">Select at least one emotion</p>
          </div>

          <div className="pills-container">
            {currentMood.emotions.map(emotion => (
              <button 
                key={emotion}
                className={`pill-btn ${selectedEmotions.includes(emotion) ? 'active' : ''}`}
                style={selectedEmotions.includes(emotion) ? { backgroundColor: currentMood.color, color: 'white', borderColor: currentMood.color } : {}}
                onClick={() => toggleSelection(emotion, selectedEmotions, setSelectedEmotions)}
              >
                {emotion}
              </button>
            ))}
          </div>

          <div className="bottom-action mt-auto">
            <button className="btn-primary w-full" onClick={handleNext}>
              Continue
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Context & Note */}
      {step === 3 && (
        <div className="step-content animate-fade-in">
          <div className="question-header text-center mt-2 mb-6">
            <h2>...and what made you<br/>feel this way?</h2>
          </div>

          <div className="section-block">
            <h4 className="section-title mb-3 text-sm text-muted">Environment / Triggers</h4>
            <div className="pills-container small-gap">
              {CONTEXTS.map(ctx => (
                <button 
                  key={ctx}
                  className={`pill-btn small ${selectedContexts.includes(ctx) ? 'active' : ''}`}
                  style={selectedContexts.includes(ctx) ? { backgroundColor: currentMood.color, color: 'white', borderColor: currentMood.color } : {}}
                  onClick={() => toggleSelection(ctx, selectedContexts, setSelectedContexts)}
                >
                  {ctx}
                </button>
              ))}
            </div>
          </div>

          <div className="section-block mt-6">
            <h4 className="section-title mb-3 text-sm text-muted">Want to add a note?</h4>
            <textarea 
              className="note-textarea"
              placeholder="Write a few words if you want..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={4}
            ></textarea>
          </div>

          <div className="bottom-action mt-auto">
            <button className="btn-primary w-full" onClick={handleNext}>
              Complete
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default MoodCheckin;
