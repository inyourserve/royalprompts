import React, { useState } from 'react';
import { Clock, Users, ArrowLeft, Award, MapPin, X, MessageCircle, User as UserIcon } from 'lucide-react';
import { User } from '../App';

interface ListViewProps {
  user: User;
  onBack: () => void;
}

// Mock data for nearby users with some long skill names
const nearbyUsers = [
  {
    id: '1',
    name: 'Sarah Chen',
    skills: ['User Experience Design', 'Advanced Prototyping', 'Design Systems'],
    tagline: 'Crafting digital experiences that users love',
    experienceLevel: 'Senior',
    avatar: 'https://images.pexels.com/photos/1102341/pexels-photo-1102341.jpeg?auto=compress&cs=tinysrgb&w=400',
    distance: '0.8 km',
    lastSeen: '2h',
    isOnline: true,
    isSkillMatch: true
  },
  {
    id: '2',
    name: 'Alex Kumar',
    skills: ['Frontend Development', 'React & TypeScript', 'Node.js Development'],
    tagline: 'Building fast, scalable web applications',
    experienceLevel: 'Lead',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    distance: '1.2 km',
    lastSeen: '5h',
    isOnline: false,
    isSkillMatch: false
  },
  {
    id: '3',
    name: 'Maya Patel',
    skills: ['Product Strategy & Vision', 'Advanced Analytics', 'Growth Hacking'],
    tagline: 'Turning ideas into successful products',
    experienceLevel: 'Senior',
    avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
    distance: '2.1 km',
    lastSeen: '1d',
    isOnline: true,
    isSkillMatch: false
  }
];

const ListView: React.FC<ListViewProps> = ({ user, onBack }) => {
  const [filteredUsers, setFilteredUsers] = useState(nearbyUsers);

  const handleSendRequest = (userId: string) => {
    console.log('Sending request to:', userId);
    setFilteredUsers(prev => prev.filter(u => u.id !== userId));
  };

  const handleViewProfile = (nearbyUser: any) => {
    console.log('Viewing profile:', nearbyUser);
  };

  return (
    <div className="flex-1 bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="px-5 py-4 bg-white border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="btn-icon"
          >
            <ArrowLeft size={18} className="text-gray-600" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-gray-900">Nearby</h1>
            <p className="text-xs text-gray-600">
              {filteredUsers.length} professionals nearby
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-20">
        <div className="px-5 py-3 space-y-3">
          {filteredUsers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 px-6">
              <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center mb-3">
                <Users size={20} className="text-gray-400" />
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">All caught up!</h3>
              <p className="text-xs text-gray-600 text-center max-w-sm">
                You've connected with everyone nearby. Check back later for new people.
              </p>
            </div>
          ) : (
            filteredUsers.map((nearbyUser) => (
              <div key={nearbyUser.id} className="card-interactive">
                <div className="flex space-x-4 mb-4">
                  <div className="relative flex-shrink-0">
                    <img
                      src={nearbyUser.avatar}
                      alt={nearbyUser.name}
                      className="w-14 h-14 rounded-xl object-cover"
                    />
                    {nearbyUser.isOnline && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                    {nearbyUser.isSkillMatch && (
                      <div className="absolute -top-1 -left-1 w-3.5 h-3.5 bg-brand rounded-full flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-subheading">{nearbyUser.name}</h3>
                      <button
                        onClick={() => setFilteredUsers(prev => prev.filter(u => u.id !== nearbyUser.id))}
                        className="btn-icon"
                      >
                        <X size={14} className="text-gray-400" />
                      </button>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-small text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Award size={12} />
                        <span>{nearbyUser.experienceLevel}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin size={12} />
                        <span>{nearbyUser.distance}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock size={12} />
                        <span>{nearbyUser.lastSeen}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="skills-container mb-3">
                  {nearbyUser.skills.slice(0, 2).map((skill) => (
                    <span 
                      key={skill}
                      className="badge-skill skill-item"
                      title={skill} // Shows full text on hover
                    >
                      {skill}
                    </span>
                  ))}
                  {nearbyUser.skills.length > 2 && (
                    <span className="badge-neutral skill-item">
                      +{nearbyUser.skills.length - 2}
                    </span>
                  )}
                </div>

                <p className="text-caption text-gray-700 mb-4 leading-relaxed">
                  {nearbyUser.tagline}
                </p>

                <div className="flex space-x-3">
                  <button 
                    onClick={() => handleViewProfile(nearbyUser)}
                    className="btn-secondary flex-1 text-sm flex items-center justify-center space-x-2"
                  >
                    <UserIcon size={16} />
                    <span>View</span>
                  </button>
                  <button
                    onClick={() => handleSendRequest(nearbyUser.id)}
                    className="btn-primary flex-1 text-sm flex items-center justify-center space-x-2"
                  >
                    <MessageCircle size={16} />
                    <span>Connect</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ListView;