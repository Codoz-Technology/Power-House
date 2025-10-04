import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationCenter = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "price_drop",
      title: "Price Drop Alert",
      message: "Luxury 3BHK Penthouse in Worli dropped by ₹20,000",
      timestamp: "2025-07-15 09:30 AM",
      isRead: false,
      priority: "high",
      actionUrl: "/property-detail-page",
      icon: "TrendingDown",
      color: "text-success",
      bgColor: "bg-success/10"
    },
    {
      id: 2,
      type: "new_match",
      title: "New Property Match",
      message: "5 new properties match your \'Family Home Bangalore\' search",
      timestamp: "2025-07-15 08:15 AM",
      isRead: false,
      priority: "medium",
      actionUrl: "/property-search-discovery",
      icon: "Search",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      id: 3,
      type: "inquiry_response",
      title: "Owner Responded",
      message: "Rajesh Sharma replied to your inquiry about the Worli penthouse",
      timestamp: "2025-07-14 06:45 PM",
      isRead: true,
      priority: "high",
      actionUrl: "/user-dashboard",
      icon: "MessageCircle",
      color: "text-secondary",
      bgColor: "bg-secondary/10"
    },
    {
      id: 4,
      type: "viewing_reminder",
      title: "Viewing Reminder",
      message: "Property viewing scheduled for tomorrow at 2:00 PM",
      timestamp: "2025-07-14 02:30 PM",
      isRead: true,
      priority: "high",
      actionUrl: "/user-dashboard",
      icon: "Calendar",
      color: "text-warning",
      bgColor: "bg-warning/10"
    },
    {
      id: 5,
      type: "market_update",
      title: "Market Insight",
      message: "Rental prices in Bandra increased by 3% this month",
      timestamp: "2025-07-13 11:20 AM",
      isRead: true,
      priority: "low",
      actionUrl: "/user-dashboard",
      icon: "TrendingUp",
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      id: 6,
      type: "saved_search",
      title: "Search Alert Update",
      message: "Your saved search \'Investment Properties Pune\' has 2 new matches",
      timestamp: "2025-07-12 04:15 PM",
      isRead: true,
      priority: "medium",
      actionUrl: "/property-search-discovery",
      icon: "Bell",
      color: "text-trust-builder",
      bgColor: "bg-trust-builder/10"
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [settings, setSettings] = useState({
    priceDrops: true,
    newMatches: true,
    inquiryResponses: true,
    viewingReminders: true,
    marketUpdates: false,
    searchAlerts: true,
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false
  });

  const markAsRead = (notificationId) => {
    setNotifications(notifications.map(notif => 
      notif.id === notificationId ? { ...notif, isRead: true } : notif
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, isRead: true })));
  };

  const deleteNotification = (notificationId) => {
    setNotifications(notifications.filter(notif => notif.id !== notificationId));
  };

  const filteredNotifications = notifications.filter(notif => {
    if (filter === 'unread') return !notif.isRead;
    if (filter === 'high') return notif.priority === 'high';
    return true;
  });

  const unreadCount = notifications.filter(notif => !notif.isRead).length;

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  const toggleSetting = (settingKey) => {
    setSettings(prev => ({
      ...prev,
      [settingKey]: !prev[settingKey]
    }));
  };

  return (
    <div className="bg-surface rounded-lg border border-border shadow-property-card">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <h2 className="text-lg font-semibold text-text-primary">Notifications</h2>
            {unreadCount > 0 && (
              <span className="px-2 py-1 bg-primary text-primary-foreground rounded-full text-xs font-medium">
                {unreadCount} new
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" iconName="Settings" iconPosition="left">
              Settings
            </Button>
            {unreadCount > 0 && (
              <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                Mark all read
              </Button>
            )}
          </div>
        </div>
        
        {/* Filter Tabs */}
        <div className="flex items-center space-x-1 mt-4">
          {[
            { key: 'all', label: 'All', count: notifications.length },
            { key: 'unread', label: 'Unread', count: unreadCount },
            { key: 'high', label: 'Priority', count: notifications.filter(n => n.priority === 'high').length }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-smooth ${
                filter === tab.key
                  ? 'bg-primary text-primary-foreground'
                  : 'text-text-secondary hover:text-text-primary hover:bg-muted'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>
      
      <div className="max-h-96 overflow-y-auto">
        {filteredNotifications.length > 0 ? (
          <div className="divide-y divide-border">
            {filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 hover:bg-muted transition-smooth ${
                  !notification.isRead ? 'bg-primary/5' : ''
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-10 h-10 rounded-lg ${notification.bgColor} flex items-center justify-center flex-shrink-0`}>
                    <Icon name={notification.icon} size={18} className={notification.color} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className={`text-sm font-medium ${
                            !notification.isRead ? 'text-text-primary' : 'text-text-secondary'
                          }`}>
                            {notification.title}
                          </h3>
                          {!notification.isRead && (
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                          )}
                          {notification.priority === 'high' && (
                            <Icon name="AlertCircle" size={14} className="text-error" />
                          )}
                        </div>
                        <p className="text-sm text-text-secondary mt-1 line-clamp-2">
                          {notification.message}
                        </p>
                        <p className="text-xs text-text-secondary mt-2">
                          {formatTimestamp(notification.timestamp)}
                        </p>
                      </div>
                      
                      <div className="flex items-center space-x-1 ml-4">
                        {!notification.isRead && (
                          <Button
                            variant="ghost"
                            size="sm"
                            iconName="Check"
                            onClick={() => markAsRead(notification.id)}
                          />
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="ExternalLink"
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="X"
                          onClick={() => deleteNotification(notification.id)}
                          className="text-error hover:text-error"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center">
            <Icon name="Bell" size={48} className="mx-auto text-text-secondary mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No Notifications</h3>
            <p className="text-text-secondary">
              {filter === 'unread' ? 'All caught up! No unread notifications.' : 'You have no notifications at the moment.'}
            </p>
          </div>
        )}
      </div>
      
      {/* Notification Settings Panel */}
      <div className="border-t border-border p-6">
        <h3 className="text-sm font-semibold text-text-primary mb-4">Notification Preferences</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <h4 className="text-xs font-medium text-text-secondary uppercase tracking-wide">Alert Types</h4>
            {[
              { key: 'priceDrops', label: 'Price Drop Alerts', icon: 'TrendingDown' },
              { key: 'newMatches', label: 'New Property Matches', icon: 'Search' },
              { key: 'inquiryResponses', label: 'Inquiry Responses', icon: 'MessageCircle' },
              { key: 'viewingReminders', label: 'Viewing Reminders', icon: 'Calendar' },
              { key: 'marketUpdates', label: 'Market Updates', icon: 'TrendingUp' },
              { key: 'searchAlerts', label: 'Saved Search Alerts', icon: 'Bell' }
            ].map((setting) => (
              <div key={setting.key} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon name={setting.icon} size={16} className="text-text-secondary" />
                  <span className="text-sm text-text-primary">{setting.label}</span>
                </div>
                <button
                  onClick={() => toggleSetting(setting.key)}
                  className={`w-10 h-6 rounded-full transition-smooth ${
                    settings[setting.key] ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                    settings[setting.key] ? 'translate-x-5' : 'translate-x-1'
                  }`}></div>
                </button>
              </div>
            ))}
          </div>
          
          <div className="space-y-3">
            <h4 className="text-xs font-medium text-text-secondary uppercase tracking-wide">Delivery Methods</h4>
            {[
              { key: 'emailNotifications', label: 'Email Notifications', icon: 'Mail' },
              { key: 'pushNotifications', label: 'Push Notifications', icon: 'Smartphone' },
              { key: 'smsNotifications', label: 'SMS Notifications', icon: 'MessageSquare' }
            ].map((setting) => (
              <div key={setting.key} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon name={setting.icon} size={16} className="text-text-secondary" />
                  <span className="text-sm text-text-primary">{setting.label}</span>
                </div>
                <button
                  onClick={() => toggleSetting(setting.key)}
                  className={`w-10 h-6 rounded-full transition-smooth ${
                    settings[setting.key] ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                    settings[setting.key] ? 'translate-x-5' : 'translate-x-1'
                  }`}></div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationCenter;