import React, { useState } from 'react';
import { Check, X, Clock, MapPin, Award, Users } from 'lucide-react';
import { User } from '../App';

interface RequestsViewProps {
  user: User;
}

// Mock connection requests with some long skill names
const receivedRequests = [
  {
    id: '1',
    name: 'Sarah Chen',
    skills: ['User Experience Design', 'Advanced Prototyping', 'Design Systems', 'Research', 'Wireframing'],
    tagline: 'Crafting digital experiences that users love',
    experienceLevel: 'Senior',
    avatar: 'https://images.pexels.com/photos/1102341/pexels-photo-1102341.jpeg?auto=compress&cs=tinysrgb&w=400',
    distance: '0.8 km',
    timestamp: '2h',
    isOnline: true,
    isSkillMatch: true,
    rating: 4.9
  },
  {
    id: '2',
    name: 'Alex Kumar',
    skills: ['Frontend Development', 'React & TypeScript', 'Node.js Development', 'GraphQL'],
    tagline: 'Building fast, scalable web applications',
    experienceLevel: 'Lead',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    distance: '1.2 km',
    timestamp: '5h',
    isOnline: false,
    isSkillMatch: false,
    rating: 4.8
  }
];

const sentRequests = [
  {
    id: '1',
    name: 'Maya Patel',
    skills: ['Product Strategy & Vision', 'Advanced Analytics', 'Growth Hacking', 'A/B Testing', 'User Research'],
    tagline: 'Turning ideas into successful products',
    experienceLevel: 'Senior',
    avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
    distance: '2.1 km',
    timestamp: '1d',
    status: 'pending',
    rating: 4.7
  }
];

const RequestsView: React.FC<RequestsViewProps> = ({ user }) => {
  const [requests, setRequests] = useState(receivedRequests);
  const [requestsView, setRequestsView] = useState<'received' | 'sent'>('received');

  const handleAccept = (requestId: string) => {
    setRequests(prev => prev.filter(req => req.id !== requestId));
    console.log('Accepted request:', requestId);
  };

  const handleDecline = (requestId: string) => {
    setRequests(prev => prev.filter(req => req.id !== requestId));
    console.log('Declined request:', requestId);
  };

  return (
    <div className="flex-1 bg-gray-50 flex flex-col">
      <div className="px-5 py-4 bg-white">
        <h1 className="text-xl font-bold text-gray-900 mb-0.5">Requests</h1>
        <p className="text-xs text-gray-600 mb-4">Manage your connection requests</p>
        
        {/* Tab Switcher */}
        <div className="flex bg-gray-100 rounded-xl p-0.5">
          <button
            onClick={() => setRequestsView('received')}
            className={`flex-1 flex items-center justify-center px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
              requestsView === 'received'
                ? 'bg-white text-brand shadow-sm'
                : 'text-gray-600'
            }`}
          >
            <span>Received</span>
            {requests.length > 0 && (
              <span className="ml-1.5 bg-brand text-white text-xs px-1.5 py-0.5 rounded-full">
                {requests.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setRequestsView('sent')}
            className={`flex-1 flex items-center justify-center px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
              requestsView === 'sent'
                ? 'bg-white text-brand shadow-sm'
                : 'text-gray-600'
            }`}
          >
            <span>Sent</span>
            {sentRequests.length > 0 && (
              <span className="ml-1.5 bg-gray-200 text-gray-700 text-xs px-1.5 py-0.5 rounded-full">
                {sentRequests.length}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-20">
        <div className="px-5 py-3 space-y-3">
          {requestsView === 'received' && requests.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 px-6">
              <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center mb-3">
                <Users size={20} className="text-gray-400" />
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">No requests yet</h3>
              <p className="text-xs text-gray-600 text-center max-w-sm">
                Connection requests from other professionals will appear here
              </p>
            </div>
          ) : requestsView === 'sent' && sentRequests.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 px-6">
              <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center mb-3">
                <Users size={20} className="text-gray-400" />
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">No sent requests</h3>
              <p className="text-xs text-gray-600 text-center max-w-sm">
                Requests you send will be tracked here
              </p>
            </div>
          ) : requestsView === 'received' ? (
            requests.map((request) => (
              <div key={request.id} className="card-interactive animate-fade-in">
                {/* Top Section: Avatar + Name/Meta */}
                <div className="flex space-x-4 mb-4">
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <img
                      src={request.avatar}
                      alt={request.name}
                      className="w-14 h-14 rounded-xl object-cover"
                    />
                    {request.isOnline && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                    {request.isSkillMatch && (
                      <div className="absolute -top-1 -left-1 w-3.5 h-3.5 bg-brand rounded-full flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>
                  
                  {/* Name and Meta - Right Column */}
                  <div className="flex-1 min-w-0">
                    {/* Name */}
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-subheading">{request.name}</h3>
                    </div>
                    
                    {/* Meta info */}
                    <div className="flex items-center space-x-3 text-small text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Award size={12} />
                        <span>{request.experienceLevel}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin size={12} />
                        <span>{request.distance}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock size={12} />
                        <span>{request.timestamp}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Skills - Full Width - Single Line with Long Text Handling */}
                <div className="skills-container mb-3">
                  {request.skills.slice(0, 2).map((skill) => (
                    <span 
                      key={skill}
                      className="badge-skill skill-item"
                      title={skill} // Shows full text on hover
                    >
                      {skill}
                    </span>
                  ))}
                  {request.skills.length > 2 && (
                    <span className="badge-neutral skill-item">
                      +{request.skills.length - 2}
                    </span>
                  )}
                </div>
                
                {/* Description - Full Width */}
                <p className="text-caption text-gray-700 mb-4 leading-relaxed">
                  {request.tagline}
                </p>
                
                {/* Buttons - Full Width */}
                <div className="flex space-x-3">
                  <button
                    onClick={() => handleDecline(request.id)}
                    className="btn-secondary flex-1 text-sm flex items-center justify-center space-x-2"
                  >
                    <X size={16} />
                    <span>Decline</span>
                  </button>
                  <button
                    onClick={() => handleAccept(request.id)}
                    className="btn-primary flex-1 text-sm flex items-center justify-center space-x-2"
                  >
                    <Check size={16} />
                    <span>Accept</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            sentRequests.map((request) => (
              <div key={request.id} className="card-interactive animate-fade-in">
                {/* Top Section: Avatar + Name/Meta */}
                <div className="flex space-x-4 mb-4">
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <img
                      src={request.avatar}
                      alt={request.name}
                      className="w-14 h-14 rounded-xl object-cover"
                    />
                  </div>
                  
                  {/* Name and Meta - Right Column */}
                  <div className="flex-1 min-w-0">
                    {/* Name */}
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-subheading">{request.name}</h3>
                    </div>
                    
                    {/* Meta info */}
                    <div className="flex items-center space-x-3 text-small text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Award size={12} />
                        <span>{request.experienceLevel}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin size={12} />
                        <span>{request.distance}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock size={12} />
                        <span>{request.timestamp}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Skills - Full Width - Single Line with Long Text Handling */}
                <div className="skills-container mb-3">
                  {request.skills.slice(0, 2).map((skill) => (
                    <span 
                      key={skill} 
                      className="badge-skill skill-item"
                      title={skill} // Shows full text on hover
                    >
                      {skill}
                    </span>
                  ))}
                  {request.skills.length > 2 && (
                    <span className="badge-neutral skill-item">
                      +{request.skills.length - 2}
                    </span>
                  )}
                </div>
                
                {/* Description - Full Width */}
                <p className="text-caption text-gray-700 mb-4 leading-relaxed">
                  {request.tagline}
                </p>
                
                {/* Status - Full Width */}
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-small font-medium text-yellow-700">Pending Response</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestsView;