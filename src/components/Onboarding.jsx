import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import logo from '../assets/logo.png';

const Onboarding = ({ onComplete }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    weight: '',
    height: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name) {
      onComplete(formData);
    }
  };

  return (
    <div className="page-wrapper animate-fade-in flex flex-col justify-center bg-white min-h-screen" style={{ padding: '24px' }}>
      <div className="text-center mb-8">
        <img src={logo} alt="Logo" className="mx-auto mb-4" style={{ width: '80px' }} />
        <h2 className="text-2xl font-semibold text-main mb-2">Welcome to Pak Pink Jai</h2>
        <p className="text-muted">Let's get to know you better to personalize your experience.</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="form-group">
          <label className="text-sm font-medium text-muted mb-1 block">What should we call you?</label>
          <input 
            type="text" name="name" required
            className="w-full p-4 rounded-2xl bg-gray-50 border border-gray-100 outline-none focus:border-primary transition-all"
            placeholder="Your Nickname"
            value={formData.name} onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="form-group">
            <label className="text-sm font-medium text-muted mb-1 block">Age</label>
            <input 
              type="number" name="age" 
              className="w-full p-4 rounded-2xl bg-gray-50 border border-gray-100 outline-none focus:border-primary transition-all"
              placeholder="e.g. 24"
              value={formData.age} onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label className="text-sm font-medium text-muted mb-1 block">Gender</label>
            <select 
              name="gender" 
              className="w-full p-4 rounded-2xl bg-gray-50 border border-gray-100 outline-none focus:border-primary transition-all"
              value={formData.gender} onChange={handleChange}
            >
              <option value="">Select...</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other / Prefer not to say</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="form-group">
            <label className="text-sm font-medium text-muted mb-1 block">Weight (kg)</label>
            <input 
              type="number" name="weight" 
              className="w-full p-4 rounded-2xl bg-gray-50 border border-gray-100 outline-none focus:border-primary transition-all"
              placeholder="e.g. 55"
              value={formData.weight} onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label className="text-sm font-medium text-muted mb-1 block">Height (cm)</label>
            <input 
              type="number" name="height" 
              className="w-full p-4 rounded-2xl bg-gray-50 border border-gray-100 outline-none focus:border-primary transition-all"
              placeholder="e.g. 165"
              value={formData.height} onChange={handleChange}
            />
          </div>
        </div>

        <button type="submit" className="btn-primary mt-8">
          Start Journey <Heart size={18} />
        </button>
      </form>
    </div>
  );
};

export default Onboarding;
