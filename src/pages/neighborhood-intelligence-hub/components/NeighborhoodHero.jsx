import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const NeighborhoodHero = ({ selectedNeighborhood, onNeighborhoodChange }) => {
  const neighborhoods = [
    {
      id: 1,
      name: "Koramangala",
      city: "Bangalore",
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=400&fit=crop",
      rating: 4.5,
      properties: 1250,
      avgRent: "₹35,000",
      description: "Tech hub with vibrant nightlife and excellent connectivity"
    },
    {
      id: 2,
      name: "Bandra West",
      city: "Mumbai",
      image: "https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?w=800&h=400&fit=crop",
      rating: 4.7,
      properties: 890,
      avgRent: "₹65,000",
      description: "Upscale locality with premium amenities and sea views"
    },
    {
      id: 3,
      name: "Connaught Place",
      city: "Delhi",
      image: "https://images.pixabay.com/photo/2019/11/07/20/47/buildings-4609595_1280.jpg?w=800&h=400&fit=crop",
      rating: 4.3,
      properties: 675,
      avgRent: "₹45,000",
      description: "Central business district with historical significance"
    }
  ];

  const currentNeighborhood = neighborhoods.find(n => n.id === selectedNeighborhood) || neighborhoods[0];

  return (
    <div className="relative bg-gradient-to-br from-primary/10 to-secondary/10 overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-primary">
              <Icon name="MapPin" size={20} />
              <span className="text-sm font-medium">Neighborhood Intelligence</span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-text-primary leading-tight">
              Discover Your Perfect
              <span className="text-primary block">Neighborhood</span>
            </h1>
            
            <p className="text-lg text-text-secondary max-w-lg">
              Explore detailed area profiles, lifestyle insights, and hyperlocal intelligence to make informed decisions about where to live.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">50+</div>
                <div className="text-sm text-text-secondary">Neighborhoods</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary">15K+</div>
                <div className="text-sm text-text-secondary">Reviews</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">6km</div>
                <div className="text-sm text-text-secondary">Radius Analysis</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <Button variant="default" iconName="Search" iconPosition="left">
                Explore Areas
              </Button>
              <Button variant="outline" iconName="BarChart3" iconPosition="left">
                Market Insights
              </Button>
            </div>
          </div>

          {/* Featured Neighborhood Card */}
          <div className="bg-surface rounded-2xl shadow-modal overflow-hidden">
            <div className="relative h-48">
              <Image 
                src={currentNeighborhood.image} 
                alt={currentNeighborhood.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-surface/90 backdrop-blur-sm rounded-lg px-3 py-1 flex items-center space-x-1">
                <Icon name="Star" size={16} className="text-warning fill-current" />
                <span className="text-sm font-medium">{currentNeighborhood.rating}</span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-bold text-text-primary">{currentNeighborhood.name}</h3>
                <span className="text-sm text-text-secondary">{currentNeighborhood.city}</span>
              </div>
              
              <p className="text-text-secondary mb-4">{currentNeighborhood.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="text-sm text-text-secondary">Properties</div>
                  <div className="font-semibold text-text-primary">{currentNeighborhood.properties}</div>
                </div>
                <div>
                  <div className="text-sm text-text-secondary">Avg Rent</div>
                  <div className="font-semibold text-primary">{currentNeighborhood.avgRent}</div>
                </div>
              </div>
              
              <Button variant="outline" fullWidth iconName="ArrowRight" iconPosition="right">
                View Details
              </Button>
            </div>
          </div>
        </div>

        {/* Neighborhood Selector */}
        <div className="mt-12">
          <div className="flex items-center space-x-4 overflow-x-auto pb-4">
            {neighborhoods.map((neighborhood) => (
              <button
                key={neighborhood.id}
                onClick={() => onNeighborhoodChange(neighborhood.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
                  selectedNeighborhood === neighborhood.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-surface text-text-secondary hover:text-text-primary hover:bg-muted'
                }`}
              >
                {neighborhood.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NeighborhoodHero;