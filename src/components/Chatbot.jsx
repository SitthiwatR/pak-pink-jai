import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot } from 'lucide-react';
import './Chatbot.css';

const generateCBTResponse = (text) => {
  const lowerText = text.toLowerCase();
  if (lowerText.includes('stress') || lowerText.includes('tired') || lowerText.includes('exhausted')) {
    return 'I hear you. It sounds like you are carrying a lot right now. What is the one thing causing the most pressure? Sometimes breaking it down makes it feel more manageable.';
  } else if (lowerText.includes('sad') || lowerText.includes('cry') || lowerText.includes('sorry') || lowerText.includes('fail')) {
    return 'It is completely normal to feel sad. Let us reflect on this: What thought is passing through your mind right now? Is there any evidence that contradicts this negative thought?';
  } else if (lowerText.includes('good') || lowerText.includes('happy') || lowerText.includes('ok')) {
    return 'That is wonderful to hear! It is great to acknowledge these positive moments. What contributed to you feeling good today? Recognizing this can help us recreate it.';
  } else if (lowerText.includes('anxious') || lowerText.includes('worry') || lowerText.includes('afraid')) {
    return 'Anxiety can be overwhelming. Let us ground ourselves. Try taking a deep breath. Are you worried about something specific? Is this a "what if" scenario, or something happening right now?';
  } else if (lowerText.includes('lonely') || lowerText.includes('alone')) {
    return 'Feeling lonely is tough. I am here for you. Let us challenge this feeling: Is there someone you have connected with recently, or a small activity that makes you feel more present?';
  }
  return 'Thank you for sharing that with me. Could you tell me a little more about how that makes you feel, and what thoughts are going through your mind?';
};

const Chatbot = ({ userProfile, onChatUpdate }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: `Hello ${userProfile?.name || ''}! 😊 I'm here to listen and help you explore your thoughts. How are you feeling right now?`, sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
    if (onChatUpdate) {
      onChatUpdate(messages);
    }
  }, [messages, isTyping, onChatUpdate]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    const newMessages = [...messages, { id: Date.now(), text: userText, sender: 'user' }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = generateCBTResponse(userText);
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        text: botResponse, 
        sender: 'bot' 
      }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="page-wrapper animate-fade-in chatbot-page bg-[#F8F5EE]">
      <div className="chatbot-header bg-white shadow-sm border-b border-gray-100 py-4 px-6 flex items-center gap-3 rounded-b-3xl mb-4">
        <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center">
          <Bot size={24} className="text-primary" />
        </div>
        <div>
          <h2 className="font-semibold text-lg text-gray-800">Pak Pink Jai AI</h2>
          <p className="text-xs text-muted">CBT-guided Companion</p>
        </div>
      </div>

      <div className="chat-container flex-1">
        {messages.map(msg => (
          <div key={msg.id} className={`message-wrapper ${msg.sender}`}>
            <div className={`message-bubble ${msg.sender} ${msg.sender === 'user' ? 'shadow-md' : 'shadow-sm'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="message-wrapper bot">
            <div className="message-bubble bot typing-indicator shadow-sm">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-area bg-white p-4 rounded-t-3xl shadow-[0_-4px_24px_rgba(0,0,0,0.02)] border-t border-gray-50 flex gap-3" onSubmit={handleSend}>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your thoughts here..." 
          className="chat-input flex-1 bg-gray-50 border-none px-4 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all"
        />
        <button type="submit" className="btn-send w-12 h-12 rounded-full flex items-center justify-center bg-primary text-white shadow-md transition-transform hover:scale-105" disabled={!input.trim()}>
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default Chatbot;
