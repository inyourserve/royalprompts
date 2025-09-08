import React, { useState } from 'react';
import { ArrowLeft, Heart, Lock, Unlock, Copy, Share2, ExternalLink, Instagram } from 'lucide-react';
import { Prompt } from '../App';
import ImageWithFallback from './ImageWithFallback';

interface PromptDetailsPageProps {
  prompt: Prompt;
  onBack: () => void;
  onFavouriteToggle: (promptId: string) => void;
  isFavourite: boolean;
}

const PromptDetailsPage: React.FC<PromptDetailsPageProps> = ({
  prompt,
  onBack,
  onFavouriteToggle,
  isFavourite,
}) => {
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);

  const handleUnlock = async () => {
    setIsUnlocking(true);
    // Simulate unlock process
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsUnlocking(false);
    setIsUnlocked(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.promptText);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: prompt.title,
          text: prompt.promptText,
          url: window.location.href,
        });
      } catch (err) {
        console.error('Error sharing: ', err);
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      handleCopy();
    }
  };

  const handleOpenChatGPT = () => {
    const chatGPTUrl = `https://chat.openai.com/`;
    window.open(chatGPTUrl, '_blank');
  };

  const handleInstagramLink = () => {
    if (prompt.instagramLink) {
      window.open(prompt.instagramLink, '_blank');
    }
  };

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
          
          <h1 className="text-lg font-semibold text-white truncate flex-1 text-left ml-4">
            {prompt.title}
          </h1>
          
          {prompt.instagramLink && (
            <button
              onClick={handleInstagramLink}
              className="p-2 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all"
            >
              <Instagram size={24} className="text-white" />
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pt-20 flex flex-col">
        {/* Image Container - takes remaining height */}
        <div className="flex-1 px-6">
          <div className="relative rounded-2xl overflow-hidden h-full">
            <ImageWithFallback
              src={prompt.image}
              alt={prompt.title}
              className="w-full h-full object-cover"
            />
            
            {/* Favorite Button Overlay */}
            <button
              onClick={() => onFavouriteToggle(prompt.id)}
              className="absolute top-4 right-4 p-3 rounded-full bg-black/50 backdrop-blur-sm hover:bg-black/70 transition-all"
            >
              {isFavourite ? (
                <Heart size={20} className="text-red-500 fill-current" />
              ) : (
                <Heart size={20} className="text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Section */}
      <div className="px-6 pb-4 bg-gradient-to-t from-black/20 to-transparent pt-4">
        {/* Prompt Description */}
        <div className="mb-4">
          {!isUnlocked ? (
            // Locked Description Box
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <Lock size={16} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm">Prompt Description</h3>
                  <p className="text-white/60 text-xs">This prompt is locked</p>
                </div>
              </div>
              <div className="bg-black/20 rounded-xl p-3 border border-white/10">
                <button
                  onClick={handleUnlock}
                  disabled={isUnlocking}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium text-sm transition-all hover:scale-[1.02] disabled:opacity-50"
                >
                  {isUnlocking ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <Unlock size={16} />
                  )}
                  {isUnlocking ? 'Unlocking...' : 'Unlock to View Prompt'}
                </button>
              </div>
            </div>
          ) : (
            // Unlocked Prompt Input Box
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-white font-semibold text-sm">Prompt Text</h3>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-2 py-1 rounded-lg bg-white/10 text-white text-xs hover:bg-white/20 transition-all"
                >
                  <Copy size={12} />
                  {isCopied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <div className="relative">
                <textarea
                  value={prompt.promptText}
                  readOnly
                  className="w-full h-24 p-3 rounded-xl bg-black/20 border border-white/10 text-white text-sm resize-none focus:outline-none focus:border-white/30"
                  placeholder="Prompt text will appear here..."
                />
              </div>
            </div>
          )}
        </div>

        {/* Bottom Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleShare}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/10 backdrop-blur-sm text-white font-medium text-sm transition-all hover:bg-white/20 hover:scale-[1.02]"
          >
            <Share2 size={16} />
            Share
          </button>
          
          <button
            onClick={handleOpenChatGPT}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/10 backdrop-blur-sm text-white font-medium text-sm transition-all hover:bg-white/20 hover:scale-[1.02]"
          >
            <ExternalLink size={16} />
            Open in ChatGPT
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromptDetailsPage;
