import React, { useState } from 'react';
import { 
  MapPin, 
  Edit3, 
  Camera, 
  User as UserIcon, 
  Phone, 
  CheckCircle,
  ArrowRight,
  Star,
  TrendingUp
} from 'lucide-react';
import { User } from '../App';

interface ProfileViewProps {
  user: User;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  // Check if profile is auto-generated (minimal)
  const isAutoProfile = user.name.startsWith('User_');
  const hasPhoto = !user.avatar.includes('dicebear.com');
  const hasBio = user.tagline && !user.tagline.includes('Just joined') && !user.tagline.includes('Looking to connect');

  const profileCompleteness = (() => {
    let score = 40; // Base score for phone verification
    if (!isAutoProfile) score += 20; // Real name
    if (hasPhoto) score += 20; // Photo
    if (hasBio) score += 20; // Custom bio
    return score;
  })();

  const handleSave = () => {
    setIsEditing(false);
    // In a real app, this would update the user profile
    console.log('Saving profile:', editedUser);
  };

  if (isEditing) {
    return (
      <div className="flex-1 bg-gray-50 flex flex-col">
        <div className="px-5 py-4 bg-white border-b border-gray-100">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setIsEditing(false)}
              className="btn-ghost"
            >
              Cancel
            </button>
            <h2 className="text-lg font-semibold text-gray-900">Edit Profile</h2>
            <button
              onClick={handleSave}
              className="btn-ghost text-brand"
            >
              Save
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pb-20">
          <div className="px-5 py-6 space-y-6">
            {/* Photo Upload */}
            <div className="text-center">
              <div className="relative inline-block">
                <img
                  src={editedUser.avatar}
                  alt={editedUser.name}
                  className="w-20 h-20 rounded-2xl object-cover"
                />
                <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-brand text-white rounded-full flex items-center justify-center">
                  <Camera size={16} />
                </button>
              </div>
              <p className="text-sm text-gray-600 mt-2">Tap to change photo</p>
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input
                type="text"
                value={editedUser.name}
                onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
                className="input-field"
                placeholder="Your full name"
              />
            </div>

            {/* Bio */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
              <textarea
                value={editedUser.tagline}
                onChange={(e) => setEditedUser({ ...editedUser, tagline: e.target.value })}
                className="input-field min-h-[80px] resize-none"
                placeholder="Tell others about yourself..."
              />
              <p className="text-xs text-gray-500 mt-1">Keep it short and engaging</p>
            </div>

            {/* Experience Level */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
              <select
                value={editedUser.experienceLevel}
                onChange={(e) => setEditedUser({ ...editedUser, experienceLevel: e.target.value })}
                className="input-field"
              >
                <option value="Getting Started">Getting Started</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Expert">Expert</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gray-50 flex flex-col">
      <div className="px-5 py-4 bg-white">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Profile</h1>
          <button
            onClick={() => setIsEditing(true)}
            className="btn-icon"
          >
            <Edit3 size={18} className="text-gray-600" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-20">
        {/* Profile Improvement Banner */}
        {profileCompleteness < 100 && (
          <div className="mx-5 mt-3 mb-4">
            <div className="bg-gradient-to-r from-brand to-brand-dark rounded-2xl p-4 text-white">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <TrendingUp size={20} />
                  <span className="font-semibold">Profile {profileCompleteness}% Complete</span>
                </div>
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-white/20 px-3 py-1 rounded-lg text-sm font-medium"
                >
                  Improve
                </button>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2 mb-2">
                <div 
                  className="bg-white h-2 rounded-full transition-all duration-500"
                  style={{ width: `${profileCompleteness}%` }}
                />
              </div>
              <p className="text-sm opacity-90">
                🔥 Get 3x more connections with a complete profile!
              </p>
            </div>
          </div>
        )}

        <div className="px-5 py-6">
          {/* Main Profile Card */}
          <div className="card mb-6">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="relative mb-4">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-20 h-20 rounded-2xl object-cover"
                />
                {!hasPhoto && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-500 text-white rounded-full flex items-center justify-center">
                    <Camera size={12} />
                  </div>
                )}
              </div>
              
              <h1 className="text-xl font-bold text-gray-900 mb-1">
                {isAutoProfile ? (
                  <span className="text-gray-500">Add Your Name</span>
                ) : (
                  user.name
                )}
              </h1>
              
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-brand font-medium">{user.skills[0]}</span>
                <span className="text-gray-400">•</span>
                <span className="text-gray-600">{user.experienceLevel}</span>
              </div>
              
              <div className="flex items-center space-x-1 text-gray-600 mb-4">
                <MapPin size={14} />
                <span className="text-sm">{user.location.city}</span>
              </div>
              
              <p className="text-gray-700 leading-relaxed max-w-sm">
                {hasBio ? user.tagline : (
                  <span className="text-gray-400 italic">
                    "Add a bio to tell others about yourself"
                  </span>
                )}
              </p>
            </div>

            {/* Verification Status */}
            <div className="border-t border-gray-100 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Verification Status</span>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="text-sm font-medium text-green-700">Phone Verified</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Improvement Actions */}
          {profileCompleteness < 100 && (
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Improvements</h3>
              <div className="space-y-3">
                {!hasPhoto && (
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Camera size={16} className="text-blue-600" />
                      </div>
                      <span className="font-medium text-gray-900">Add your photo</span>
                    </div>
                    <ArrowRight size={16} className="text-gray-400" />
                  </button>
                )}
                
                {isAutoProfile && (
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <UserIcon size={16} className="text-green-600" />
                      </div>
                      <span className="font-medium text-gray-900">Add your name</span>
                    </div>
                    <ArrowRight size={16} className="text-gray-400" />
                  </button>
                )}
                
                {!hasBio && (
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Edit3 size={16} className="text-purple-600" />
                      </div>
                      <span className="font-medium text-gray-900">Write a short bio</span>
                    </div>
                    <ArrowRight size={16} className="text-gray-400" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileView;