import React from 'react';
import { X, Home, Heart, HelpCircle, Star, Share2, MessageCircle } from 'lucide-react';

interface MenuDrawerProps {
  onClose: () => void;
  onNavigate: (page: 'home' | 'favourites' | 'how-to-use') => void;
}

const MenuDrawer: React.FC<MenuDrawerProps> = ({ onClose, onNavigate }) => {
  const menuItems = [
    {
      icon: <Home size={24} className="text-white" />,
      title: 'Home',
      action: () => onNavigate('home'),
    },
    {
      icon: <Heart size={24} className="text-white" />,
      title: 'Favourite',
      action: () => onNavigate('favourites'),
    },
    {
      icon: <HelpCircle size={24} className="text-white" />,
      title: 'How to Use',
      action: () => onNavigate('how-to-use'),
    },
    {
      icon: <Star size={24} className="text-white" />,
      title: 'Rate Us',
      action: () => {
        // In a real app, this would open the app store rating
        window.open('https://apps.apple.com', '_blank');
      },
    },
    {
      icon: <Share2 size={24} className="text-white" />,
      title: 'Share Our App',
      action: () => {
        if (navigator.share) {
          navigator.share({
            title: 'Royal Prompts',
            text: 'Check out this amazing AI prompts app!',
            url: window.location.href,
          });
        } else {
          // Fallback for browsers that don't support Web Share API
          navigator.clipboard.writeText(window.location.href);
          alert('App link copied to clipboard!');
        }
      },
    },
    {
      icon: <MessageCircle size={24} className="text-white" />,
      title: 'WhatsApp Channel',
      action: () => {
        window.open('https://wa.me/your-channel-link', '_blank');
      },
    },
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed left-0 top-0 h-full w-80 bg-black/90 backdrop-blur-xl z-50 transform transition-transform duration-300 ease-out border-r border-white/10">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-white/10">
          <h2 className="text-2xl font-bold text-white">Menu</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all"
          >
            <X size={24} className="text-white" />
          </button>
        </div>

        {/* Menu Items */}
        <div className="p-6">
          <div className="space-y-3">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  item.action();
                  onClose();
                }}
                className="w-full flex items-center gap-4 p-4 rounded-xl bg-white/10 backdrop-blur-sm text-white font-medium transition-all hover:bg-white/20 hover:scale-[1.02]"
              >
                <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                  {item.icon}
                </div>
                <span className="text-left">{item.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/10">
          <div className="text-center">
            <h3 className="text-white font-semibold mb-2">Royal Prompts</h3>
            <p className="text-white/60 text-sm">
              Unlock the power of AI prompts
            </p>
            <p className="text-white/40 text-xs mt-2">
              Version 1.0.0
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default MenuDrawer;
