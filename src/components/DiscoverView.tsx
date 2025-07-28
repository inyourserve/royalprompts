import React, { useState } from 'react';
import { MapPin, Clock, Award, MessageCircle, ArrowLeft, Share, Star, User as UserIcon } from 'lucide-react';
import { User } from '../App';

interface DiscoverViewProps {
  user: User;
}

// Mock nearby professionals with some long skill names to test
const nearbyProfessionals = [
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
  },
  {
    id: '3',
    name: 'Maya Patel',
    skills: ['Product Strategy & Vision', 'Advanced Analytics', 'Growth Hacking', 'A/B Testing', 'User Research'],
    tagline: 'Turning ideas into successful products that scale',
    experienceLevel: 'Senior',
    avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
    distance: '2.1 km',
    timestamp: '1d',
    isOnline: true,
    isSkillMatch: false,
    rating: 4.7
  }
];

const DiscoverView: React.FC<DiscoverViewProps> = ({ user }) => {
  const [viewingProfile, setViewingProfile] = useState<any>(null);
  const [radiusFilter, setRadiusFilter] = useState<number>(5);

  // Smart radius expansion when no users found
  const getFilteredProfessionals = () => {
    let filtered = nearbyProfessionals.filter(p => 
      parseFloat(p.distance.replace(' km', '')) <= radiusFilter
    );
    
    if (filtered.length === 0 && radiusFilter < 100) {
      const expandedRadius = radiusFilter * 2;
      filtered = nearbyProfessionals.filter(p => 
        parseFloat(p.distance.replace(' km', '')) <= expandedRadius
      );
    }
    
    return filtered;
  };

  const filteredProfessionals = getFilteredProfessionals();

  const handleConnect = (professionalId: string) => {
    console.log('Connecting with professional:', professionalId);
  };

  const handleViewProfile = (professional: any) => {
    setViewingProfile(professional);
  };

  // Profile View Modal
  if (viewingProfile) {
    return (
      <div className="flex-1 bg-white flex flex-col animate-slide-up">
        <div className="px-5 py-4 bg-white border-b border-gray-100">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setViewingProfile(null)}
              className="btn-icon"
            >
              <ArrowLeft size={18} className="text-gray-600" />
            </button>
            <h2 className="text-lg font-semibold text-gray-900">Profile</h2>
            <button className="btn-icon">
              <Share size={18} className="text-gray-600" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pb-20">
          <div className="px-5 py-6">
            <div className="flex flex-col items-center mb-6">
              <div className="relative mb-4">
                <img
                  src={viewingProfile.avatar}
                  alt={viewingProfile.name}
                  className="w-16 h-16 rounded-2xl object-cover shadow-md"
                />
                {viewingProfile.isOnline && (
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                )}
              </div>
              
              <h1 className="text-xl font-bold text-gray-900 mb-1 text-center">{viewingProfile.name}</h1>
              
              <div className="skills-container justify-center mb-3 max-w-full">
                {viewingProfile.skills.slice(0, 2).map((skill: string) => (
                  <span key={skill} className="badge-skill skill-item" title={skill}>
                    {skill}
                  </span>
                ))}
                {viewingProfile.skills.length > 2 && (
                  <span className="badge-neutral skill-item">
                    +{viewingProfile.skills.length - 2}
                  </span>
                )}
              </div>
              
              <p className="text-gray-700 text-center mb-4 leading-relaxed text-sm max-w-xs">
                {viewingProfile.tagline}
              </p>
              
              <div className="flex items-center space-x-4 text-xs text-gray-600 mb-6">
                <div className="flex items-center space-x-1">
                  <Award size={12} />
                  <span>{viewingProfile.experienceLevel}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin size={12} />
                  <span>{viewingProfile.distance} away</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star size={12} />
                  <span>4.8 rating</span>
                </div>
              </div>

              <div className="w-full max-w-sm">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">About</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Passionate about creating user-centered digital experiences. I specialize in mobile app design and have worked with startups and Fortune 500 companies.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 px-5 py-3 bg-white border-t border-gray-100">
          <button
            onClick={() => {
              handleConnect(viewingProfile.id);
              setViewingProfile(null);
            }}
            className="btn-primary w-full flex items-center justify-center space-x-2"
          >
            <MessageCircle size={16} />
            <span>Send Connection Request</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gray-50 flex flex-col">
      <div className="px-5 py-4 bg-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900 mb-0.5">Discover</h1>
            <p className="text-xs text-gray-600">
              Connect with talented professionals nearby
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-20">
        <div className="px-5 py-3 space-y-3">
          {filteredProfessionals.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 px-6">
              <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center mb-3">
                <MapPin size={20} className="text-gray-400" />
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">No one nearby yet</h3>
              <p className="text-xs text-gray-600 text-center max-w-sm leading-relaxed">
                We're expanding your search radius to find more professionals. Check back later for new connections.
              </p>
            </div>
          ) : (
            filteredProfessionals.map((professional) => (
              <div key={professional.id} className="card-interactive animate-fade-in">
                {/* Top Section: Avatar + Name/Meta */}
                <div className="flex space-x-4 mb-4">
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <img
                      src={professional.avatar}
                      alt={professional.name}
                      className="w-14 h-14 rounded-xl object-cover"
                    />
                    {professional.isOnline && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                    {professional.isSkillMatch && (
                      <div className="absolute -top-1 -left-1 w-3.5 h-3.5 bg-brand rounded-full flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>
                  
                  {/* Name and Meta - Right Column */}
                  <div className="flex-1 min-w-0">
                    {/* Name */}
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-subheading">{professional.name}</h3>
                    </div>
                    
                    {/* Meta info */}
                    <div className="flex items-center space-x-3 text-small text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Award size={12} />
                        <span>{professional.experienceLevel}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin size={12} />
                        <span>{professional.distance}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock size={12} />
                        <span>{professional.timestamp}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Skills - Full Width - Single Line with Long Text Handling */}
                <div className="skills-container mb-3">
                  {professional.skills.slice(0, 2).map((skill) => (
                    <span 
                      key={skill}
                      className="badge-skill skill-item"
                      title={skill} // Shows full text on hover
                    >
                      {skill}
                    </span>
                  ))}
                  {professional.skills.length > 2 && (
                    <span className="badge-neutral skill-item">
                      +{professional.skills.length - 2}
                    </span>
                  )}
                </div>
                
                {/* Description - Full Width */}
                <p className="text-caption text-gray-700 mb-4 leading-relaxed">
                  {professional.tagline}
                </p>
                
                {/* Buttons - Full Width */}
                <div className="flex space-x-3">
                  <button 
                    onClick={() => handleViewProfile(professional)}
                    className="btn-secondary flex-1 text-sm flex items-center justify-center space-x-2"
                  >
                    <UserIcon size={16} />
                    <span>View</span>
                  </button>
                  <button
                    onClick={() => handleConnect(professional.id)}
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

export default DiscoverView;