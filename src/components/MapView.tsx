import React, { useState } from 'react';
import { MapPin, MessageCircle, Award, X, Clock, Users } from 'lucide-react';
import { User } from '../App';

interface MapViewProps {
  user: User;
  radiusFilter: number;
}

// Mock nearby users data
const nearbyUsers = [
  {
    id: '1',
    name: 'Sarah Chen',
    skills: ['UI/UX Design'],
    tagline: 'Creating delightful user experiences',
    experienceLevel: 'Advanced',
    avatar: 'https://images.pexels.com/photos/1102341/pexels-photo-1102341.jpeg?auto=compress&cs=tinysrgb&w=400',
    distance: '0.8 km',
    timestamp: '2 hours ago',
    position: { top: '30%', left: '65%' },
    isSkillMatch: true
  },
  {
    id: '2',
    name: 'Alex Kumar',
    skills: ['Frontend Development'],
    tagline: 'React & TypeScript enthusiast',
    experienceLevel: 'Expert',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    distance: '1.2 km',
    timestamp: '5 hours ago',
    position: { top: '45%', left: '40%' },
    isSkillMatch: false
  },
  {
    id: '3',
    name: 'Maya Patel',
    skills: ['Digital Marketing'],
    tagline: 'Growth hacker & content strategist',
    experienceLevel: 'Intermediate',
    avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
    distance: '2.1 km',
    timestamp: '1 day ago',
    position: { top: '60%', left: '70%' },
    isSkillMatch: false
  },
  {
    id: '4',
    name: 'David Singh',
    skills: ['UI/UX Design'],
    tagline: 'Capturing stories through lens',
    experienceLevel: 'Advanced',
    avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400',
    distance: '0.5 km',
    timestamp: '3 hours ago',
    position: { top: '25%', left: '45%' },
    isSkillMatch: true
  }
];

const MapView: React.FC<MapViewProps> = ({ user, radiusFilter }) => {
  const [selectedUser, setSelectedUser] = useState<typeof nearbyUsers[0] | null>(null);

  const handleSendRequest = (userId: string) => {
    console.log('Sending connection request to user:', userId);
    setSelectedUser(null);
  };

  // Filter users based on radius
  const filteredUsers = nearbyUsers.filter(u => 
    parseFloat(u.distance.replace(' km', '')) <= radiusFilter
  );

  return (
    <div className="flex-1 relative bg-gray-50 pb-24">
      {/* Map Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200">
        <div className="absolute inset-0 opacity-10">
          <div 
            className="w-full h-full bg-repeat"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}
          ></div>
        </div>
      </div>

      {/* User Pins */}
      {filteredUsers.map((nearbyUser) => (
        <button
          key={nearbyUser.id}
          onClick={() => setSelectedUser(nearbyUser)}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition-transform"
          style={{ top: nearbyUser.position.top, left: nearbyUser.position.left }}
        >
          <div className="relative">
            <div className={`w-16 h-16 rounded-full border-4 border-white shadow-xl overflow-hidden ring-2 ${
              nearbyUser.isSkillMatch ? 'ring-blue-400' : 'ring-gray-300'
            }`}>
              <img
                src={nearbyUser.avatar}
                alt={nearbyUser.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-white flex items-center justify-center shadow-lg ${
              nearbyUser.isSkillMatch ? 'bg-blue-500' : 'bg-gray-400'
            }`}>
              {nearbyUser.isSkillMatch ? (
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              ) : (
                <div className="w-2 h-2 bg-white rounded-full"></div>
              )}
            </div>
          </div>
        </button>
      ))}

      {/* Current User Pin */}
      <div
        className="absolute transform -translate-x-1/2 -translate-y-1/2"
        style={{ top: '50%', left: '50%' }}
      >
        <div className="relative">
          <div className="w-18 h-18 rounded-full border-4 border-blue-500 shadow-xl overflow-hidden ring-4 ring-blue-200">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
            <div className="bg-blue-500 text-white px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shadow-lg">
              You
            </div>
          </div>
        </div>
      </div>

      {/* Selected User Bottom Sheet */}
      {selectedUser && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-end z-50">
          <div className="bg-white rounded-t-3xl p-6 w-full animate-slide-up max-h-[70%] overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center space-x-4">
                <img
                  src={selectedUser.avatar}
                  alt={selectedUser.name}
                  className="w-20 h-20 rounded-2xl object-cover"
                />
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{selectedUser.name}</h3>
                  <div className="mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      selectedUser.isSkillMatch
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-200 text-gray-700'
                    }`}>
                      {selectedUser.skills[0]}
                    </span>
                    {selectedUser.isSkillMatch && (
                      <span className="ml-2 text-xs text-blue-600">🎯 Skill Match</span>
                    )}
                  </div>
                  <div className="flex items-center space-x-3 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <MapPin size={12} />
                      <span>{selectedUser.distance} away</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock size={12} />
                      <span>{selectedUser.timestamp}</span>
                    </div>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedUser(null)}
                className="p-3 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={20} className="text-gray-600" />
              </button>
            </div>

            <div className="mb-6">
              <p className="text-body text-gray-700 mb-3">{selectedUser.tagline}</p>
              <div className="flex items-center space-x-2 mb-4">
                <Award size={16} className="text-gray-500" />
                <span className="text-caption text-gray-600">{selectedUser.experienceLevel}</span>
              </div>
            </div>

            <button
              onClick={() => handleSendRequest(selectedUser.id)}
              className="w-full btn-primary flex items-center justify-center space-x-2"
            >
              <MessageCircle size={20} />
              <span>Send Connection Request</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapView;