import React from 'react';
import { Users, MapPin, MessageCircle, Sparkles } from 'lucide-react';

interface SplashScreenProps {
  onContinue: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onContinue }) => {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* Status Bar */}
      <div className="flex justify-between items-center px-6 py-4 bg-white">
        <span className="text-black font-medium text-sm">9:41</span>
        <div className="flex items-center gap-1 text-black">
          <span className="text-xs">••••</span>
          <span>📶</span>
          <span>🔋</span>
        </div>
      </div>

      {/* Hero Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div className="mb-12">
          <div className="w-24 h-24 bg-brand rounded-3xl flex items-center justify-center mb-8 mx-auto shadow-xl">
            <Users size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">SkillMate</h1>
          <p className="text-lg text-gray-600 leading-relaxed max-w-sm">
            Connect with talented professionals and accelerate your career
          </p>
        </div>

        {/* Feature highlights */}
        <div className="space-y-6 mb-16 w-full max-w-sm">
          <div className="flex items-center space-x-4 text-left">
            <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center flex-shrink-0">
              <MapPin size={20} className="text-brand" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">Discover Nearby</h3>
              <p className="text-caption">Find skilled professionals in your area</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 text-left">
            <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center flex-shrink-0">
              <MessageCircle size={20} className="text-brand" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">Connect & Collaborate</h3>
              <p className="text-caption">Build meaningful professional relationships</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 text-left">
            <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Sparkles size={20} className="text-brand" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">Expert Guidance</h3>
              <p className="text-caption">Learn from industry leaders and experts</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <div className="px-8 pb-12">
        <button
          onClick={onContinue}
          className="w-full bg-brand text-white font-semibold py-4 px-6 rounded-2xl text-lg hover:bg-brand-dark transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default SplashScreen;