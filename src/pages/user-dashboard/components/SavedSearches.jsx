import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SavedSearches = () => {
  const [searches, setSearches] = useState([
    {
      id: 1,
      name: "2BHK in Bandra",
      location: "Bandra West, Mumbai",
      budget: "₹40,000 - ₹60,000",
      type: "rent",
      filters: "2 BHK, Furnished, Pet-friendly",
      newMatches: 5,
      totalMatches: 23,
      lastUpdated: "2 hours ago",
      alertsEnabled: true,
      matchQuality: 85
    },
    {
      id: 2,
      name: "Investment Properties Pune",
      location: "Pune, Maharashtra",
      budget: "₹50L - ₹1Cr",
      type: "sale",
      filters: "1-2 BHK, Ready to move, Good ROI",
      newMatches: 2,
      totalMatches: 12,
      lastUpdated: "1 day ago",
      alertsEnabled: true,
      matchQuality: 72
    },
    {
      id: 3,
      name: "Family Home Bangalore",
      location: "Whitefield, Bangalore",
      budget: "₹1.5Cr - ₹2.5Cr",
      type: "sale",
      filters: "3-4 BHK, Gated community, Schools nearby",
      newMatches: 0,
      totalMatches: 8,
      lastUpdated: "3 days ago",
      alertsEnabled: false,
      matchQuality: 91
    },
    {
      id: 4,
      name: "Studio Apartment Delhi",
      location: "Connaught Place, Delhi",
      budget: "₹25,000 - ₹35,000",
      type: "rent",
      filters: "Studio/1 BHK, Furnished, Metro nearby",
      newMatches: 1,
      totalMatches: 15,
      lastUpdated: "5 days ago",
      alertsEnabled: true,
      matchQuality: 68
    }
  ]);

  const toggleAlerts = (searchId) => {
    setSearches(searches.map(search => 
      search.id === searchId 
        ? { ...search, alertsEnabled: !search.alertsEnabled }
        : search
    ));
  };

  const getMatchQualityColor = (quality) => {
    if (quality >= 80) return 'text-success';
    if (quality >= 60) return 'text-warning';
    return 'text-error';
  };

  const getMatchQualityBg = (quality) => {
    if (quality >= 80) return 'bg-success';
    if (quality >= 60) return 'bg-warning';
    return 'bg-error';
  };

  return (
    <div className="bg-surface rounded-lg border border-border shadow-property-card">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text-primary">Saved Searches</h2>
          <Button variant="default" size="sm" iconName="Plus" iconPosition="left">
            New Search
          </Button>
        </div>
      </div>
      
      <div className="p-6">
        <div className="space-y-4">
          {searches.map((search) => (
            <div key={search.id} className="p-4 rounded-lg border border-border hover:bg-muted transition-smooth">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <h3 className="font-medium text-text-primary">{search.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      search.type === 'rent' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {search.type === 'rent' ? 'Rent' : 'Sale'}
                    </span>
                    {search.newMatches > 0 && (
                      <span className="px-2 py-1 bg-primary text-primary-foreground rounded-full text-xs font-medium">
                        {search.newMatches} new
                      </span>
                    )}
                  </div>
                  
                  <div className="mt-2 space-y-1">
                    <p className="text-sm text-text-secondary flex items-center">
                      <Icon name="MapPin" size={14} className="mr-2" />
                      {search.location}
                    </p>
                    <p className="text-sm text-text-secondary flex items-center">
                      <Icon name="IndianRupee" size={14} className="mr-2" />
                      {search.budget}
                    </p>
                    <p className="text-sm text-text-secondary flex items-center">
                      <Icon name="Filter" size={14} className="mr-2" />
                      {search.filters}
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-6 mt-3">
                    <div className="flex items-center space-x-2">
                      <Icon name="Search" size={14} className="text-text-secondary" />
                      <span className="text-sm text-text-secondary">
                        {search.totalMatches} matches
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Icon name="Clock" size={14} className="text-text-secondary" />
                      <span className="text-sm text-text-secondary">
                        {search.lastUpdated}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 rounded-full bg-border"></div>
                        <div className="w-16 h-2 bg-border rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${getMatchQualityBg(search.matchQuality)} transition-all duration-300`}
                            style={{ width: `${search.matchQuality}%` }}
                          ></div>
                        </div>
                      </div>
                      <span className={`text-sm font-medium ${getMatchQualityColor(search.matchQuality)}`}>
                        {search.matchQuality}%
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 ml-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName={search.alertsEnabled ? "Bell" : "BellOff"}
                    onClick={() => toggleAlerts(search.id)}
                    className={search.alertsEnabled ? "text-primary" : "text-text-secondary"}
                  />
                  <Button variant="ghost" size="sm" iconName="Edit2" />
                  <Button variant="ghost" size="sm" iconName="Trash2" className="text-error hover:text-error" />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 text-center">
          <Button variant="outline" iconName="Plus" iconPosition="left">
            Create New Search Alert
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SavedSearches;