import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RecentlyViewed = () => {
  const recentProperties = [
    {
      id: 1,
      title: "Luxury 3BHK Apartment",
      location: "Bandra West, Mumbai",
      price: "₹85,000",
      type: "rent",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
      viewedAt: "2 hours ago",
      status: "Available",
      statusColor: "text-success",
      priceChange: "+₹5,000",
      priceChangeType: "increase",
      bedrooms: 3,
      bathrooms: 2,
      area: "1,200 sq ft",
      isNew: false,
      hasUpdate: true
    },
    {
      id: 2,
      title: "Modern 2BHK Flat",
      location: "Koramangala, Bangalore",
      price: "₹45,000",
      type: "rent",
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?w=400&h=300&fit=crop",
      viewedAt: "1 day ago",
      status: "Available",
      statusColor: "text-success",
      priceChange: "No change",
      priceChangeType: "neutral",
      bedrooms: 2,
      bathrooms: 2,
      area: "950 sq ft",
      isNew: false,
      hasUpdate: false
    },
    {
      id: 3,
      title: "Spacious 4BHK Villa",
      location: "Gurgaon Sector 56",
      price: "₹2.8 Cr",
      type: "sale",
      image: "https://images.pixabay.com/photo/2016/06/24/10/47/house-1477041_1280.jpg?w=400&h=300&fit=crop",
      viewedAt: "3 days ago",
      status: "Under Negotiation",
      statusColor: "text-warning",
      priceChange: "-₹20,000",
      priceChangeType: "decrease",
      bedrooms: 4,
      bathrooms: 3,
      area: "2,800 sq ft",
      isNew: false,
      hasUpdate: true
    },
    {
      id: 4,
      title: "Cozy 1BHK Studio",
      location: "Andheri East, Mumbai",
      price: "₹28,000",
      type: "rent",
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
      viewedAt: "1 week ago",
      status: "Recently Rented",
      statusColor: "text-error",
      priceChange: "No change",
      priceChangeType: "neutral",
      bedrooms: 1,
      bathrooms: 1,
      area: "450 sq ft",
      isNew: false,
      hasUpdate: false
    }
  ];

  return (
    <div className="bg-surface rounded-lg border border-border shadow-property-card">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text-primary">Recently Viewed Properties</h2>
          <Button variant="ghost" size="sm" iconName="ExternalLink" iconPosition="right">
            View All
          </Button>
        </div>
      </div>
      
      <div className="p-6">
        <div className="space-y-4">
          {recentProperties.map((property) => (
            <div key={property.id} className="flex items-center space-x-4 p-4 rounded-lg border border-border hover:bg-muted transition-smooth">
              <div className="relative">
                <div className="w-20 h-20 rounded-lg overflow-hidden">
                  <Image 
                    src={property.image} 
                    alt={property.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                {property.hasUpdate && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full"></div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <Link 
                      to="/property-detail-page" 
                      className="text-sm font-medium text-text-primary hover:text-primary transition-quick line-clamp-1"
                    >
                      {property.title}
                    </Link>
                    <p className="text-xs text-text-secondary mt-1 flex items-center">
                      <Icon name="MapPin" size={12} className="mr-1" />
                      {property.location}
                    </p>
                    <div className="flex items-center space-x-3 mt-2">
                      <span className="text-sm font-semibold text-text-primary">
                        {property.price}
                        {property.type === 'rent' && <span className="text-xs text-text-secondary">/month</span>}
                      </span>
                      <span className={`text-xs ${property.statusColor}`}>
                        {property.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right ml-4">
                    <p className="text-xs text-text-secondary">{property.viewedAt}</p>
                    {property.priceChangeType !== 'neutral' && (
                      <p className={`text-xs mt-1 ${
                        property.priceChangeType === 'increase' ? 'text-error' : 'text-success'
                      }`}>
                        {property.priceChange}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 mt-2 text-xs text-text-secondary">
                  <span className="flex items-center">
                    <Icon name="Bed" size={12} className="mr-1" />
                    {property.bedrooms} BHK
                  </span>
                  <span className="flex items-center">
                    <Icon name="Bath" size={12} className="mr-1" />
                    {property.bathrooms} Bath
                  </span>
                  <span className="flex items-center">
                    <Icon name="Square" size={12} className="mr-1" />
                    {property.area}
                  </span>
                </div>
              </div>
              
              <div className="flex flex-col space-y-2">
                <Button variant="ghost" size="sm" iconName="Heart">
                  Save
                </Button>
                <Button variant="outline" size="sm" iconName="MessageCircle">
                  Contact
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecentlyViewed;