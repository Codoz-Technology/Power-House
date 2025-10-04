import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FavoriteProperties = () => {
  const [favorites, setFavorites] = useState([
    {
      id: 1,
      title: "Premium 3BHK Penthouse",
      location: "Worli, Mumbai", 
      price: "₹1.2 Cr",
      type: "sale",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop",
      savedAt: "3 days ago",
      bedrooms: 3,
      bathrooms: 3,
      area: "1,800 sq ft",
      amenities: ["Swimming Pool", "Gym", "Parking"],
      personalNote: "Perfect for investment, great sea view",
      priceHistory: [
        { date: "2025-07-10", price: "₹1.25 Cr" },
        { date: "2025-07-15", price: "₹1.2 Cr" }
      ],
      status: "Available",
      contactAttempts: 2,
      lastContacted: "2 days ago"
    },
    {
      id: 2,
      title: "Modern 2BHK Apartment",
      location: "Indiranagar, Bangalore",
      price: "₹55,000",
      type: "rent",
      image: "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?w=400&h=300&fit=crop",
      savedAt: "1 week ago",
      bedrooms: 2,
      bathrooms: 2,
      area: "1,100 sq ft",
      amenities: ["Furnished", "Balcony", "Power Backup"],
      personalNote: "Close to office, good connectivity",
      priceHistory: [
        { date: "2025-07-08", price: "₹58,000" },
        { date: "2025-07-15", price: "₹55,000" }
      ],
      status: "Available",
      contactAttempts: 1,
      lastContacted: "5 days ago"
    },
    {
      id: 3,
      title: "Luxury Villa with Garden",
      location: "Gurgaon Sector 42",
      price: "₹3.5 Cr",
      type: "sale",
      image: "https://images.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg?w=400&h=300&fit=crop",
      savedAt: "2 weeks ago",
      bedrooms: 4,
      bathrooms: 4,
      area: "3,200 sq ft",
      amenities: ["Garden", "Garage", "Security"],
      personalNote: "Dream home for family, spacious layout",
      priceHistory: [
        { date: "2025-07-01", price: "₹3.8 Cr" },
        { date: "2025-07-15", price: "₹3.5 Cr" }
      ],
      status: "Price Reduced",
      contactAttempts: 3,
      lastContacted: "1 week ago"
    }
  ]);

  const removeFavorite = (propertyId) => {
    setFavorites(favorites.filter(fav => fav.id !== propertyId));
  };

  const getPriceChange = (property) => {
    if (property.priceHistory.length < 2) return null;
    const latest = property.priceHistory[property.priceHistory.length - 1];
    const previous = property.priceHistory[property.priceHistory.length - 2];
    
    const latestPrice = parseFloat(latest.price.replace(/[₹,\s]/g, ''));
    const previousPrice = parseFloat(previous.price.replace(/[₹,\s]/g, ''));
    
    if (latestPrice < previousPrice) {
      return { type: 'decrease', text: 'Price dropped' };
    } else if (latestPrice > previousPrice) {
      return { type: 'increase', text: 'Price increased' };
    }
    return null;
  };

  return (
    <div className="bg-surface rounded-lg border border-border shadow-property-card">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text-primary">Favorite Properties</h2>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" iconName="Download" iconPosition="left">
              Export
            </Button>
            <Button variant="ghost" size="sm" iconName="Share2" iconPosition="left">
              Share List
            </Button>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {favorites.map((property) => {
            const priceChange = getPriceChange(property);
            
            return (
              <div key={property.id} className="border border-border rounded-lg overflow-hidden hover:shadow-modal transition-smooth">
                <div className="relative">
                  <div className="h-48 overflow-hidden">
                    <Image 
                      src={property.image} 
                      alt={property.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute top-3 right-3 flex space-x-2">
                    <button
                      onClick={() => removeFavorite(property.id)}
                      className="w-8 h-8 bg-surface rounded-full flex items-center justify-center shadow-property-card hover:bg-error hover:text-error-foreground transition-smooth"
                    >
                      <Icon name="Heart" size={16} className="fill-current text-error" />
                    </button>
                    <button className="w-8 h-8 bg-surface rounded-full flex items-center justify-center shadow-property-card hover:bg-muted transition-smooth">
                      <Icon name="Share2" size={16} />
                    </button>
                  </div>
                  {priceChange && (
                    <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${
                      priceChange.type === 'decrease' ? 'bg-success text-success-foreground' : 'bg-error text-error-foreground'
                    }`}>
                      {priceChange.text}
                    </div>
                  )}
                </div>
                
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <Link 
                        to="/property-detail-page" 
                        className="text-lg font-semibold text-text-primary hover:text-primary transition-quick line-clamp-1"
                      >
                        {property.title}
                      </Link>
                      <p className="text-sm text-text-secondary flex items-center mt-1">
                        <Icon name="MapPin" size={14} className="mr-1" />
                        {property.location}
                      </p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      property.type === 'rent' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {property.type === 'rent' ? 'Rent' : 'Sale'}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xl font-bold text-text-primary">
                      {property.price}
                      {property.type === 'rent' && <span className="text-sm text-text-secondary">/month</span>}
                    </span>
                    <span className={`text-sm ${
                      property.status === 'Available' ? 'text-success' : 
                      property.status === 'Price Reduced' ? 'text-warning' : 'text-text-secondary'
                    }`}>
                      {property.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4 mb-3 text-sm text-text-secondary">
                    <span className="flex items-center">
                      <Icon name="Bed" size={14} className="mr-1" />
                      {property.bedrooms} BHK
                    </span>
                    <span className="flex items-center">
                      <Icon name="Bath" size={14} className="mr-1" />
                      {property.bathrooms} Bath
                    </span>
                    <span className="flex items-center">
                      <Icon name="Square" size={14} className="mr-1" />
                      {property.area}
                    </span>
                  </div>
                  
                  <div className="mb-3">
                    <div className="flex flex-wrap gap-1">
                      {property.amenities.slice(0, 3).map((amenity, index) => (
                        <span key={index} className="px-2 py-1 bg-muted text-text-secondary text-xs rounded">
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {property.personalNote && (
                    <div className="mb-3 p-2 bg-muted rounded text-sm">
                      <p className="text-text-secondary">
                        <Icon name="StickyNote" size={14} className="inline mr-1" />
                        {property.personalNote}
                      </p>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between text-xs text-text-secondary mb-3">
                    <span>Saved {property.savedAt}</span>
                    <span>Contacted {property.contactAttempts} times</span>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" fullWidth iconName="MessageCircle" iconPosition="left">
                      Contact Owner
                    </Button>
                    <Button variant="default" size="sm" fullWidth iconName="Calendar" iconPosition="left">
                      Schedule Visit
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {favorites.length === 0 && (
          <div className="text-center py-12">
            <Icon name="Heart" size={48} className="mx-auto text-text-secondary mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No Favorite Properties</h3>
            <p className="text-text-secondary mb-4">Start exploring properties and save your favorites here</p>
            <Button variant="default" iconName="Search" iconPosition="left">
              Browse Properties
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoriteProperties;