import React, { useState } from 'react';
import { Users, MessageCircle, User as UserIcon, UserPlus } from 'lucide-react';
import { User } from '../App';
import DiscoverView from './DiscoverView';
import ChatView from './ChatView';
import ProfileView from './ProfileView';
import RequestsView from './RequestsView';

interface MainAppProps {
  user: User;
}

type MainTab = 'discover' | 'requests' | 'messages' | 'profile';

const MainApp: React.FC<MainAppProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<MainTab>('discover');

  const renderContent = () => {
    switch (activeTab) {
      case 'discover':
        return <DiscoverView user={user} />;
      case 'requests':
        return <RequestsView user={user} />;
      case 'messages':
        return <ChatView user={user} />;
      case 'profile':
        return <ProfileView user={user} />;
      default:
        return <DiscoverView user={user} />;
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Status Bar */}
      <div className="flex justify-between items-center px-5 py-3 bg-white">
        <span className="text-gray-900 font-medium text-sm">9:41</span>
        <div className="flex items-center gap-1 text-black">
          <span className="text-xs">••••</span>
          <span>📶</span>
          <span>🔋</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden bg-white relative">
        {renderContent()}
      </div>
      
      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <div className="flex justify-around items-center">
          <button
            onClick={() => setActiveTab('discover')}
            className={`nav-item ${
              activeTab === 'discover' ? 'nav-item-active' : 'nav-item-inactive'
            }`}
          >
            <Users size={20} strokeWidth={activeTab === 'discover' ? 2.5 : 2} />
            <span className="text-xs font-medium">Discover</span>
          </button>
          
          <button
            onClick={() => setActiveTab('requests')}
            className={`nav-item relative ${
              activeTab === 'requests' ? 'nav-item-active' : 'nav-item-inactive'
            }`}
          >
            <UserPlus size={20} strokeWidth={activeTab === 'requests' ? 2.5 : 2} />
            <span className="text-xs font-medium">Requests</span>
            {activeTab !== 'requests' && (
              <div className="notification-dot"></div>
            )}
          </button>
          
          <button
            onClick={() => setActiveTab('messages')}
            className={`nav-item relative ${
              activeTab === 'messages' ? 'nav-item-active' : 'nav-item-inactive'
            }`}
          >
            <MessageCircle size={20} strokeWidth={activeTab === 'messages' ? 2.5 : 2} />
            <span className="text-xs font-medium">Messages</span>
            {activeTab !== 'messages' && (
              <div className="notification-dot"></div>
            )}
          </button>
          
          <button
            onClick={() => setActiveTab('profile')}
            className={`nav-item ${
              activeTab === 'profile' ? 'nav-item-active' : 'nav-item-inactive'
            }`}
          >
            <UserIcon size={20} strokeWidth={activeTab === 'profile' ? 2.5 : 2} />
            <span className="text-xs font-medium">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MainApp;