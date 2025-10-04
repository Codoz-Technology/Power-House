import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InteractiveAmenityMap = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [mapView, setMapView] = useState('satellite');

  const amenityCategories = [
    { id: 'all', name: 'All', icon: 'MapPin', count: 156 },
    { id: 'restaurants', name: 'Restaurants', icon: 'UtensilsCrossed', count: 45 },
    { id: 'schools', name: 'Schools', icon: 'GraduationCap', count: 12 },
    { id: 'hospitals', name: 'Healthcare', icon: 'Heart', count: 8 },
    { id: 'shopping', name: 'Shopping', icon: 'ShoppingBag', count: 23 },
    { id: 'transport', name: 'Transport', icon: 'Train', count: 15 },
    { id: 'entertainment', name: 'Entertainment', icon: 'Music', count: 18 },
    { id: 'fitness', name: 'Fitness', icon: 'Dumbbell', count: 11 }
  ];

  const nearbyAmenities = [
    {
      id: 1,
      name: "Phoenix MarketCity",
      category: "shopping",
      type: "Shopping Mall",
      distance: "0.8 km",
      rating: 4.5,
      reviews: 2340,
      walkTime: "10 min",
      icon: "ShoppingBag"
    },
    {
      id: 2,
      name: "Manipal Hospital",
      category: "hospitals",
      type: "Multi-specialty Hospital",
      distance: "1.2 km",
      rating: 4.3,
      reviews: 890,
      walkTime: "15 min",
      icon: "Heart"
    },
    {
      id: 3,
      name: "Koramangala Metro Station",
      category: "transport",
      type: "Metro Station",
      distance: "0.5 km",
      rating: 4.0,
      reviews: 1250,
      walkTime: "6 min",
      icon: "Train"
    },
    {
      id: 4,
      name: "Toit Brewpub",
      category: "restaurants",
      type: "Restaurant & Bar",
      distance: "0.3 km",
      rating: 4.6,
      reviews: 3200,
      walkTime: "4 min",
      icon: "UtensilsCrossed"
    },
    {
      id: 5,
      name: "Delhi Public School",
      category: "schools",
      type: "CBSE School",
      distance: "1.5 km",
      rating: 4.4,
      reviews: 450,
      walkTime: "18 min",
      icon: "GraduationCap"
    },
    {
      id: 6,
      name: "Gold\'s Gym",
      category: "fitness",
      type: "Fitness Center",
      distance: "0.7 km",
      rating: 4.2,
      reviews: 680,
      walkTime: "9 min",
      icon: "Dumbbell"
    }
  ];

  const filteredAmenities = selectedCategory === 'all' 
    ? nearbyAmenities 
    : nearbyAmenities.filter(amenity => amenity.category === selectedCategory);

  return (
    <div className="bg-surface rounded-2xl shadow-property-card overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-text-primary">Interactive Amenity Map</h2>
            <p className="text-text-secondary">Explore nearby facilities within 6km radius</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant={mapView === 'satellite' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setMapView('satellite')}
            >
              Satellite
            </Button>
            <Button
              variant={mapView === 'street' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setMapView('street')}
            >
              Street
            </Button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {amenityCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-smooth ${
                selectedCategory === category.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-text-secondary hover:text-text-primary hover:bg-muted/80'
              }`}
            >
              <Icon name={category.icon} size={16} />
              <span>{category.name}</span>
              <span className="text-xs opacity-75">({category.count})</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-0">
        {/* Map Area */}
        <div className="lg:col-span-2 h-96 lg:h-[500px] relative bg-muted">
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title="Koramangala Amenity Map"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=12.9352,77.6245&z=15&output=embed"
            className="border-0"
          ></iframe>
          
          {/* Map Controls */}
          <div className="absolute top-4 right-4 bg-surface rounded-lg shadow-modal p-2 space-y-2">
            <button className="w-8 h-8 bg-primary text-primary-foreground rounded flex items-center justify-center hover:bg-primary/90 transition-smooth">
              <Icon name="Plus" size={16} />
            </button>
            <button className="w-8 h-8 bg-surface text-text-primary rounded flex items-center justify-center hover:bg-muted transition-smooth">
              <Icon name="Minus" size={16} />
            </button>
            <button className="w-8 h-8 bg-surface text-text-primary rounded flex items-center justify-center hover:bg-muted transition-smooth">
              <Icon name="Navigation" size={16} />
            </button>
          </div>

          {/* Distance Indicator */}
          <div className="absolute bottom-4 left-4 bg-surface/90 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="flex items-center space-x-2 text-sm">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              <span className="text-text-secondary">6km radius</span>
            </div>
          </div>
        </div>

        {/* Amenities List */}
        <div className="bg-canvas p-4 overflow-y-auto max-h-[500px]">
          <div className="space-y-3">
            {filteredAmenities.map((amenity) => (
              <div key={amenity.id} className="bg-surface rounded-lg p-4 hover:shadow-property-card transition-smooth cursor-pointer">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name={amenity.icon} size={18} className="text-primary" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-text-primary truncate">{amenity.name}</h4>
                    <p className="text-sm text-text-secondary">{amenity.type}</p>
                    
                    <div className="flex items-center space-x-4 mt-2 text-xs text-text-secondary">
                      <div className="flex items-center space-x-1">
                        <Icon name="MapPin" size={12} />
                        <span>{amenity.distance}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="Clock" size={12} />
                        <span>{amenity.walkTime}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 mt-2">
                      <div className="flex items-center space-x-1">
                        <Icon name="Star" size={12} className="text-warning fill-current" />
                        <span className="text-sm font-medium">{amenity.rating}</span>
                      </div>
                      <span className="text-xs text-text-secondary">({amenity.reviews} reviews)</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveAmenityMap;