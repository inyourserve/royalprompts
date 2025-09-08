import React from 'react';
import { ArrowLeft, Search, Lock, Copy, MessageSquare, ArrowRight } from 'lucide-react';

interface HowToUsePageProps {
  onBack: () => void;
}

const HowToUsePage: React.FC<HowToUsePageProps> = ({ onBack }) => {
  const steps = [
    {
      icon: <Search size={24} className="text-white" />,
      title: 'Browse Prompts',
      description: 'Explore our collection of AI prompts across different categories',
    },
    {
      icon: <Lock size={24} className="text-white" />,
      title: 'Unlock Content',
      description: 'Tap the unlock button to access premium prompts',
    },
    {
      icon: <Copy size={24} className="text-white" />,
      title: 'Copy Prompt',
      description: 'Copy the prompt text to your clipboard with one tap',
    },
    {
      icon: <MessageSquare size={24} className="text-white" />,
      title: 'Paste in ChatGPT',
      description: 'Open ChatGPT and paste the prompt to generate amazing results',
    },
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Fixed Top Navigation */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="flex justify-between items-center px-6 py-4">
          <button
            onClick={onBack}
            className="p-2 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all"
          >
            <ArrowLeft size={24} className="text-white" />
          </button>
          
          <h1 className="text-xl font-bold text-white flex-1 text-left ml-4">How to Use</h1>
          
          <div className="w-10"></div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pt-20">
        {/* Header */}
        <div className="text-center mb-8 px-6">
          <h2 className="text-3xl font-bold text-white mb-3">Welcome to Royal Prompts</h2>
          <p className="text-white/60 text-lg">
            Your gateway to powerful AI prompts
          </p>
        </div>

        {/* Steps */}
        <div className="px-6 mb-8">
          <div className="space-y-6">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">{index + 1}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-lg mb-2">{step.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="px-6 pb-6">
          <button
            onClick={onBack}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold text-lg transition-all hover:scale-[1.02] shadow-lg"
          >
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default HowToUsePage;
