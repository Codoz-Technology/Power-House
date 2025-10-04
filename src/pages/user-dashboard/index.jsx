import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import DashboardStats from './components/DashboardStats';
import RecentlyViewed from './components/RecentlyViewed';
import SavedSearches from './components/SavedSearches';
import FavoriteProperties from './components/FavoriteProperties';
import InquiryTracking from './components/InquiryTracking';
import MarketInsights from './components/MarketInsights';
import NotificationCenter from './components/NotificationCenter';
import ProfileManagement from './components/ProfileManagement';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'properties', label: 'My Properties', icon: 'Heart' },
    { id: 'searches', label: 'Saved Searches', icon: 'Search' },
    { id: 'inquiries', label: 'Inquiries', icon: 'MessageCircle' },
    { id: 'insights', label: 'Market Insights', icon: 'TrendingUp' },
    { id: 'notifications', label: 'Notifications', icon: 'Bell' },
    { id: 'profile', label: 'Profile', icon: 'User' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8">
            <DashboardStats />
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <div className="xl:col-span-2">
                <RecentlyViewed />
              </div>
              <div>
                <div className="bg-surface rounded-lg border border-border shadow-property-card p-6">
                  <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <Button variant="outline" fullWidth iconName="Search" iconPosition="left">
                      Search Properties
                    </Button>
                    <Button variant="outline" fullWidth iconName="Plus" iconPosition="left">
                      Create Search Alert
                    </Button>
                    <Button variant="outline" fullWidth iconName="MapPin" iconPosition="left">
                      Explore Neighborhoods
                    </Button>
                    <Button variant="outline" fullWidth iconName="Calculator" iconPosition="left">
                      EMI Calculator
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'properties':
        return <FavoriteProperties />;
      case 'searches':
        return <SavedSearches />;
      case 'inquiries':
        return <InquiryTracking />;
      case 'insights':
        return <MarketInsights />;
      case 'notifications':
        return <NotificationCenter />;
      case 'profile':
        return <ProfileManagement />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Dashboard Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
                <p className="text-text-secondary mt-1">
                  Welcome back, Arjun! Here's your property activity overview.
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" iconName="Download" iconPosition="left">
                  Export Data
                </Button>
                <Button variant="default" iconName="Plus" iconPosition="left">
                  List Property
                </Button>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="mb-8">
            <div className="border-b border-border">
              <nav className="flex space-x-8 overflow-x-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-smooth ${
                      activeTab === tab.id
                        ? 'border-primary text-primary' :'border-transparent text-text-secondary hover:text-text-primary hover:border-muted'
                    }`}
                  >
                    <Icon name={tab.icon} size={16} />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          <div className="mb-8">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;