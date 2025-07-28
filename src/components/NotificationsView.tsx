import React from 'react';
import { Bell, MapPin, Eye, Users, Clock } from 'lucide-react';
import { User } from '../App';

interface NotificationsViewProps {
  user: User;

}

// Mock notifications data
const notifications = [
  {
    id: '1',
    type: 'skill_match',
    title: '3 new UI/UX designers joined near you',
    description: 'Check out people with similar skills in your area',
    timestamp: '1 hour ago',
    isRead: false,
    icon: '🎯'
  },
  {
    id: '2',
    type: 'profile_view',
    title: 'Your profile was viewed 5 times today',
    description: 'People are interested in your skills',
    timestamp: '2 hours ago',
    isRead: false,
    icon: '👁️'
  },
  {
    id: '3',
    type: 'location_update',
    title: 'Your location has been updated',
    description: 'Now showing people in New Delhi area',
    timestamp: '1 day ago',
    isRead: true,
    icon: '📍'
  },
  {
    id: '4',
    type: 'app_update',
    title: 'New features available!',
    description: 'Check out the latest improvements to SkillMate',
    timestamp: '2 days ago',
    isRead: true,
    icon: '🚀'
  }
];

const NotificationsView: React.FC<NotificationsViewProps> = ({ user }) => {
  return (
    <div className="flex-1 bg-white flex flex-col">
      <div className="px-6 py-6 bg-white">
        <h2 className="text-heading mb-2">Notifications</h2>
        <p className="text-caption text-gray-600 mb-4">Stay updated with app activities</p>
      </div>

      {notifications.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <Bell size={40} className="text-gray-500" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications</h3>
          <p className="text-sm text-gray-700 text-center">
            You'll see app updates and activities here
          </p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto px-6 space-y-3 pb-24">
          {notifications.map((notification) => (
            <div key={notification.id} className={`clean-card ${!notification.isRead ? 'border-blue-200 bg-blue-50' : ''}`}>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center text-xl">
                  {notification.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-base font-semibold text-gray-900">
                      {notification.title}
                    </h3>
                    <div className="flex items-center space-x-2">
                      {!notification.isRead && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      )}
                      <span className="text-xs text-gray-500">{notification.timestamp}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{notification.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationsView;