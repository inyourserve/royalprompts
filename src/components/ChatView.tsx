import React, { useState } from 'react';
import { MessageCircle, Send, ArrowLeft, MoreHorizontal, Phone, Video, Search } from 'lucide-react';
import { User } from '../App';

interface ChatViewProps {
  user: User;
}

// Mock conversations
const conversations = [
  {
    id: '1',
    name: 'Sarah Chen',
    skills: ['UI/UX Design'],
    avatar: 'https://images.pexels.com/photos/1102341/pexels-photo-1102341.jpeg?auto=compress&cs=tinysrgb&w=400',
    lastMessage: 'Thanks for the design feedback! Really helpful insights.',
    timestamp: '2m',
    unread: 2,
    isOnline: true
  },
  {
    id: '2',
    name: 'Alex Kumar',
    skills: ['Frontend Development'],
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    lastMessage: 'Would love to collaborate on that React project.',
    timestamp: '1h',
    unread: 0,
    isOnline: false
  },
  {
    id: '3',
    name: 'Maya Patel',
    skills: ['Product Strategy'],
    avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
    lastMessage: 'The product roadmap looks solid. Let\'s discuss next steps.',
    timestamp: '3h',
    unread: 0,
    isOnline: true
  }
];

// Mock chat messages
const chatMessages = [
  {
    id: '1',
    senderId: '1',
    text: 'Hey! I saw your portfolio on Dribbble. Really impressive work!',
    timestamp: '10:30 AM',
    isOwn: false
  },
  {
    id: '2',
    senderId: 'me',
    text: 'Thank you so much! I really appreciate that 😊',
    timestamp: '10:32 AM',
    isOwn: true
  },
  {
    id: '3',
    senderId: '1',
    text: 'I\'m working on a mobile app redesign. Would you be interested in collaborating?',
    timestamp: '10:35 AM',
    isOwn: false
  },
  {
    id: '4',
    senderId: 'me',
    text: 'That sounds exciting! I\'d love to hear more about the project.',
    timestamp: '10:37 AM',
    isOwn: true
  }
];

const ChatView: React.FC<ChatViewProps> = ({ user }) => {
  const [selectedConversation, setSelectedConversation] = useState<typeof conversations[0] | null>(null);
  const [message, setMessage] = useState('');

  const handleSendMessage = () => {
    if (message.trim()) {
      console.log('Sending message:', message);
      setMessage('');
    }
  };

  if (selectedConversation) {
    return (
      <div className="flex-1 bg-white flex flex-col h-full animate-slide-up">
        {/* Chat Header */}
        <div className="flex items-center justify-between page-padding border-b border-gray-100 bg-white">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSelectedConversation(null)}
              className="btn-icon"
            >
              <ArrowLeft size={20} className="text-gray-700" />
            </button>
            <div className="relative">
              <img
                src={selectedConversation.avatar}
                alt={selectedConversation.name}
                className="avatar-sm"
              />
              {selectedConversation.isOnline && (
                <div className="absolute -bottom-1 -right-1 status-online"></div>
              )}
            </div>
            <div className="flex-1">
              <h3 className="text-body-medium">{selectedConversation.name}</h3>
              <p className="text-small">
                {selectedConversation.isOnline ? 'Online now' : 'Last seen 2h ago'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="btn-icon">
              <Phone size={20} className="text-gray-600" />
            </button>
            <button className="btn-icon">
              <Video size={20} className="text-gray-600" />
            </button>
            <button className="btn-icon">
              <MoreHorizontal size={20} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
          {chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.isOwn ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs px-4 py-3 rounded-2xl ${
                  msg.isOwn
                    ? 'bg-brand text-white'
                    : 'bg-white text-gray-900 border border-gray-200'
                }`}
              >
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <p className={`text-xs mt-2 ${msg.isOwn ? 'text-blue-100' : 'text-gray-500'}`}>
                  {msg.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="page-padding border-t border-gray-100 bg-white">
          <div className="flex items-center space-x-3">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 p-3 border border-gray-200 rounded-2xl focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10 text-sm transition-all duration-200 bg-white"
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button
              onClick={handleSendMessage}
              disabled={!message.trim()}
              className="bg-brand text-white p-3 rounded-2xl hover:bg-brand-dark transition-all duration-200 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gray-50 flex flex-col">
      <div className="page-padding bg-white">
        <h2 className="text-display mb-1">Messages</h2>
        <p className="text-caption mb-6">Stay connected with your network</p>
        
        {/* Search */}
        <div className="relative">
          <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search conversations..."
            className="search-field"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto content-with-nav">
        {conversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-6">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <MessageCircle size={32} className="text-gray-400" />
            </div>
            <h3 className="text-subheading mb-2">No conversations yet</h3>
            <p className="text-caption text-center">
              Start connecting with professionals to begin conversations
            </p>
          </div>
        ) : (
          <div className="page-padding section-spacing">
            {conversations.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation)}
                className="w-full card-interactive text-left animate-fade-in"
              >
                <div className="flex items-start space-x-4">
                  <div className="relative">
                    <img
                      src={conversation.avatar}
                      alt={conversation.name}
                      className="avatar-md"
                    />
                    {conversation.unread > 0 && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-brand text-white text-xs rounded-full flex items-center justify-center font-medium">
                        {conversation.unread}
                      </div>
                    )}
                    {conversation.isOnline && (
                      <div className="absolute -bottom-1 -right-1 status-online"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-body-medium">{conversation.name}</h3>
                      <span className="text-small">{conversation.timestamp}</span>
                    </div>
                    <p className="text-caption truncate leading-relaxed">
                      {conversation.lastMessage}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatView;