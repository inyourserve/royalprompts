import React, { useState, useMemo } from 'react';
import { ArrowRight, MapPin, CheckCircle, Phone, Smartphone, User as UserIcon, Search, X, ChevronDown, ChevronUp } from 'lucide-react';
import { User } from '../App';

interface OnboardingFlowProps {
  onComplete: (user: User) => void;
}

// Popular Skills (trending and most demanded)
const popularSkills = [
  { id: 'youtuber', name: 'YouTuber', category: 'Content Creation' },
  { id: 'blogger', name: 'Blogger', category: 'Content Creation' },
  { id: 'crypto-trader', name: 'Crypto Trader', category: 'Trading & Finance' },
  { id: 'react-developer', name: 'React Developer', category: 'Development' },
  { id: 'ui-ux-designer', name: 'UI/UX Designer', category: 'Design' },
  { id: 'digital-marketer', name: 'Digital Marketer', category: 'Marketing' },
  { id: 'video-editor', name: 'Video Editor', category: 'Content Creation' },
  { id: 'ai-prompt-engineer', name: 'AI Prompt Engineer', category: 'AI & Emerging' },
];

// Modern Skills organized by categories (targeting YouTube/Telegram audience)
const skillCategories = {
  'Content Creation': [
    'YouTuber', 'Blogger', 'Content Creator', 'Video Editor', 'Podcast Host',
    'Copywriter', 'Script Writer', 'Voice Over Artist', 'Audio Editor',
    'Live Streamer', 'Thumbnail Designer', 'Content Strategist', 'Course Creator'
  ],
  'Development': [
    'React Developer', 'JavaScript Developer', 'Python Developer', 'Full Stack Developer',
    'Frontend Developer', 'Backend Developer', 'Mobile App Developer', 'Web Developer',
    'Node.js Developer', 'Next.js Developer', 'TypeScript Developer', 'WordPress Developer',
    'Shopify Developer', 'Flutter Developer', 'React Native Developer', 'API Developer'
  ],
  'Design': [
    'UI/UX Designer', 'Graphic Designer', 'Web Designer', 'Logo Designer',
    'Brand Designer', 'Motion Graphics Designer', 'Figma Expert', 'Adobe Creative Suite',
    'Canva Designer', 'Landing Page Designer', 'App Designer', 'Design Systems'
  ],
  'Marketing': [
    'Digital Marketer', 'Social Media Manager', 'SEO Specialist', 'Content Marketer',
    'Email Marketer', 'Influencer Marketer', 'Performance Marketer', 'Growth Hacker',
    'Facebook Ads Manager', 'Google Ads Expert', 'Instagram Marketer', 'LinkedIn Marketer',
    'TikTok Marketer', 'YouTube Marketer', 'Affiliate Marketer'
  ],
  'Trading & Finance': [
    'Crypto Trader', 'Day Trader', 'Swing Trader', 'Scalper', 'Options Trader',
    'Stock Market Investor', 'Indian Stock Market', 'Forex Trader', 'Commodity Trader',
    'Technical Analyst', 'Financial Advisor', 'Investment Consultant', 'Portfolio Manager',
    'Crypto Investor', 'NFT Trader', 'DeFi Investor'
  ],
  'AI & Emerging': [
    'AI Prompt Engineer', 'ChatGPT Expert', 'Midjourney Artist', 'AI Content Creator',
    'Machine Learning Engineer', 'Data Scientist', 'Automation Specialist',
    'No-Code Developer', 'Blockchain Developer', 'Web3 Developer', 'Smart Contract Developer'
  ],
  'Business & Strategy': [
    'Digital Entrepreneur', 'Online Coach', 'Course Creator', 'Consultant',
    'Business Analyst', 'Product Manager', 'Project Manager', 'Virtual Assistant',
    'E-commerce Manager', 'Dropshipper', 'Amazon Seller', 'Freelancer',
    'Agency Owner', 'Community Manager'
  ],
  'Tech Tools & Platforms': [
    'Notion Expert', 'Airtable Specialist', 'Zapier Automation', 'WordPress Expert',
    'Webflow Designer', 'Shopify Expert', 'HubSpot Specialist', 'Google Workspace Admin',
    'Discord Moderator', 'Telegram Bot Developer', 'Chrome Extension Developer'
  ],
  'Creative & Media': [
    'Photographer', 'Videographer', 'Photo Editor', 'Sound Designer',
    'Music Producer', 'Animator', 'VFX Artist', '3D Designer',
    'Game Designer', 'Drone Pilot', 'Color Grader'
  ]
};

const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ onComplete }) => {
  const [step, setStep] = useState<'phone' | 'profile' | 'skills' | 'complete'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [name, setName] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Skill selection states
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['Content Creation', 'Trading & Finance']);

  const handleSendOtp = async () => {
    if (phoneNumber.length >= 10) {
      setIsLoading(true);
      setTimeout(() => {
        setIsOtpSent(true);
        setIsLoading(false);
      }, 1000);
    }
  };

  const handleVerifyOtp = async () => {
    if (otp.length === 4) {
      setIsLoading(true);
      setTimeout(() => {
        setStep('profile');
        setIsLoading(false);
      }, 1000);
    }
  };

  const handleSkillToggle = (skillName: string) => {
    setSelectedSkills(prev => {
      if (prev.includes(skillName)) {
        return prev.filter(skill => skill !== skillName);
      } else if (prev.length < 5) {
        return [...prev, skillName];
      }
      return prev;
    });
  };

  const removeSkill = (skillName: string) => {
    setSelectedSkills(prev => prev.filter(skill => skill !== skillName));
  };

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(cat => cat !== category)
        : [...prev, category]
    );
  };

  // Filter skills based on search term
  const filteredSkills = useMemo(() => {
    if (!searchTerm) return {};
    
    const filtered: { [key: string]: string[] } = {};
    Object.entries(skillCategories).forEach(([category, skills]) => {
      const matchingSkills = skills.filter(skill => 
        skill.toLowerCase().includes(searchTerm.toLowerCase())
      );
      if (matchingSkills.length > 0) {
        filtered[category] = matchingSkills;
      }
    });
    return filtered;
  }, [searchTerm]);

  const handleComplete = () => {
    const newUser: User = {
      id: `user_${Math.random().toString(36).substr(2, 9)}`,
      name: name || `User_${Math.random().toString().substr(2, 5)}`,
      email: `${phoneNumber.replace(/\D/g, '')}@temp.com`,
      skills: selectedSkills.length > 0 ? selectedSkills : ['Content Creator'],
      tagline: selectedSkills.length > 0 ? 
        `${selectedSkills.slice(0, 2).join(', ')} • Just joined` : 
        'Ready to connect with other creators and professionals',
      experienceLevel: 'Getting Started',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${phoneNumber}`,
      location: {
        lat: 19.0760,
        lng: 72.8777,
        city: 'Mumbai, Maharashtra'
      }
    };

    onComplete(newUser);
  };

  // Step 1: Phone Verification
  if (step === 'phone') {
    return (
      <div className="flex-1 bg-gray-50 flex flex-col">
        <div className="px-5 py-4 bg-white">
          <div className="text-center">
            <h1 className="text-xl font-bold text-gray-900 mb-0.5">Welcome!</h1>
            <p className="text-xs text-gray-600">Connect with creators and professionals near you</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pb-20">
          <div className="px-5 py-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-brand rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Phone size={28} className="text-white" />
              </div>
              <p className="text-sm text-gray-600">Step 1 of 3</p>
            </div>

            <div className="card space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mobile Number
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 py-3 border border-r-0 border-gray-200 bg-gray-50 text-gray-500 text-sm rounded-l-xl">
                    +91
                  </span>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="9876543210"
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-r-xl focus:border-brand focus:outline-none text-sm"
                  />
                </div>
              </div>

              {isOtpSent && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Enter 4-digit OTP
                  </label>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder="1234"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-brand focus:outline-none text-sm text-center text-2xl tracking-widest"
                    maxLength={4}
                  />
                </div>
              )}

              {!isOtpSent ? (
                <button
                  onClick={handleSendOtp}
                  disabled={phoneNumber.length < 10 || isLoading}
                  className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <Phone size={16} />
                  <span>{isLoading ? 'Sending...' : 'Send OTP'}</span>
                </button>
              ) : (
                <button
                  onClick={handleVerifyOtp}
                  disabled={otp.length < 4 || isLoading}
                  className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <CheckCircle size={16} />
                  <span>{isLoading ? 'Verifying...' : 'Verify OTP'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Step 2: Profile Information
  if (step === 'profile') {
    return (
      <div className="flex-1 bg-gray-50 flex flex-col">
        <div className="px-5 py-4 bg-white">
          <div className="text-center">
            <h1 className="text-xl font-bold text-gray-900 mb-0.5">Profile Setup</h1>
            <p className="text-xs text-gray-600">Tell us about yourself</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pb-20">
          <div className="px-5 py-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-brand rounded-2xl flex items-center justify-center mx-auto mb-4">
                <UserIcon size={28} className="text-white" />
              </div>
              <p className="text-sm text-gray-600">Step 2 of 3</p>
            </div>

            <div className="card space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <div className="flex items-center space-x-2 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl">
                  <MapPin size={16} className="text-gray-500" />
                  <span className="text-sm text-gray-600">Mumbai, Maharashtra</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Location can be updated later</p>
              </div>

              <button
                onClick={() => setStep('skills')}
                disabled={!name.trim()}
                className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <span>Continue</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Step 3: Skills Selection
  if (step === 'skills') {
    const displayCategories = searchTerm ? filteredSkills : skillCategories;
    
    return (
      <div className="flex-1 bg-gray-50 flex flex-col">
        <div className="px-5 py-4 bg-white border-b border-gray-100">
          <div className="text-center mb-4">
            <h1 className="text-xl font-bold text-gray-900 mb-0.5">Add Your Skills</h1>
            <p className="text-xs text-gray-600">Select up to 5 skills that best describe what you do</p>
          </div>
          
          {/* Search Bar */}
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search skills (e.g., YouTuber, Crypto Trader, React...)"
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:border-brand focus:outline-none text-sm bg-white"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pb-20">
          <div className="px-5 py-4">
            {/* Selected Skills */}
            {selectedSkills.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-gray-700">Selected Skills ({selectedSkills.length}/5)</h3>
                  {selectedSkills.length >= 5 && (
                    <span className="text-xs text-yellow-600">Maximum reached</span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedSkills.map((skill) => (
                    <div
                      key={skill}
                      className="inline-flex items-center bg-brand text-white px-3 py-1.5 rounded-lg text-sm"
                    >
                      <span>{skill}</span>
                      <button
                        onClick={() => removeSkill(skill)}
                        className="ml-2 hover:bg-white/20 rounded-full p-0.5"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Popular Skills */}
            {!searchTerm && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">🔥 Trending Skills</h3>
                <div className="grid grid-cols-2 gap-2">
                  {popularSkills.map((skill) => {
                    const isSelected = selectedSkills.includes(skill.name);
                    const isDisabled = !isSelected && selectedSkills.length >= 5;
                    
                    return (
                      <button
                        key={skill.id}
                        onClick={() => handleSkillToggle(skill.name)}
                        disabled={isDisabled}
                        className={`p-3 text-left border rounded-xl transition-all duration-200 ${
                          isSelected
                            ? 'border-brand bg-brand-50 text-brand'
                            : isDisabled
                            ? 'border-gray-200 bg-gray-50 text-gray-400'
                            : 'border-gray-200 hover:border-brand hover:bg-brand-50'
                        }`}
                      >
                        <div className="font-medium text-sm">{skill.name}</div>
                        <div className="text-xs text-gray-500">{skill.category}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Skill Categories */}
            <div className="space-y-4">
              {Object.entries(displayCategories).map(([category, skills]) => (
                <div key={category} className="card">
                  <button
                    onClick={() => toggleCategory(category)}
                    className="w-full flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <h3 className="text-sm font-medium text-gray-900">{category}</h3>
                      <span className="text-xs text-gray-500">({skills.length} skills)</span>
                    </div>
                    {expandedCategories.includes(category) ? (
                      <ChevronUp size={16} className="text-gray-400" />
                    ) : (
                      <ChevronDown size={16} className="text-gray-400" />
                    )}
                  </button>
                  
                  {expandedCategories.includes(category) && (
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <div className="grid grid-cols-1 gap-2">
                        {skills.map((skill) => {
                          const isSelected = selectedSkills.includes(skill);
                          const isDisabled = !isSelected && selectedSkills.length >= 5;
                          
                          return (
                            <button
                              key={skill}
                              onClick={() => handleSkillToggle(skill)}
                              disabled={isDisabled}
                              className={`p-2 text-left text-sm rounded-lg transition-all duration-200 ${
                                isSelected
                                  ? 'bg-green-100 text-green-700 border border-green-200'
                                  : isDisabled
                                  ? 'text-gray-400 cursor-not-allowed'
                                  : 'hover:bg-gray-100'
                              }`}
                            >
                              {skill}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Fixed Bottom Button */}
        <div className="px-5 py-4 bg-white border-t border-gray-100">
          <button
            onClick={() => setStep('complete')}
            disabled={selectedSkills.length === 0}
            className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <span>Continue with {selectedSkills.length} skill{selectedSkills.length !== 1 ? 's' : ''}</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  // Step 4: Complete
  return (
    <div className="flex-1 bg-gray-50 flex flex-col">
      <div className="px-5 py-4 bg-white">
        <div className="text-center">
          <h1 className="text-xl font-bold text-gray-900 mb-0.5">All Set!</h1>
          <p className="text-xs text-gray-600">Your profile is ready</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-20">
        <div className="px-5 py-6">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-green-600" />
            </div>
            <p className="text-sm text-gray-600">Setup Complete</p>
          </div>

          <div className="card space-y-6">
            <div className="text-center">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Welcome, {name}!</h2>
              
              {selectedSkills.length > 0 && (
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2 justify-center">
                    {selectedSkills.map((skill) => (
                      <span key={skill} className="badge-skill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              <p className="text-gray-600 mb-2">Found 50+ creators and professionals near you</p>
              <p className="text-sm text-gray-500">
                Ready to connect with like-minded people in your field
              </p>
            </div>

            <button
              onClick={handleComplete}
              className="btn-primary w-full flex items-center justify-center space-x-2 py-4"
            >
              <span>Start Discovering</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingFlow;