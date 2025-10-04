import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import NeighborhoodHero from './components/NeighborhoodHero';
import LifestyleScoring from './components/LifestyleScoring';
import InteractiveAmenityMap from './components/InteractiveAmenityMap';
import CommuteAnalysis from './components/CommuteAnalysis';
import CommunityInsights from './components/CommunityInsights';
import MarketIntelligence from './components/MarketIntelligence';
import NeighborhoodComparison from './components/NeighborhoodComparison';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const NeighborhoodIntelligenceHub = () => {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState(1);
  const [activeSection, setActiveSection] = useState('overview');

  const navigationSections = [
    { id: 'overview', name: 'Overview', icon: 'Home' },
    { id: 'lifestyle', name: 'Lifestyle', icon: 'Heart' },
    { id: 'amenities', name: 'Amenities', icon: 'MapPin' },
    { id: 'commute', name: 'Commute', icon: 'Car' },
    { id: 'community', name: 'Community', icon: 'Users' },
    { id: 'market', name: 'Market', icon: 'TrendingUp' },
    { id: 'compare', name: 'Compare', icon: 'BarChart3' }
  ];

  const handleNeighborhoodChange = (neighborhoodId) => {
    setSelectedNeighborhood(neighborhoodId);
  };

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-canvas">
      <Header />
      
      {/* Hero Section */}
      <div className="pt-16">
        <NeighborhoodHero 
          selectedNeighborhood={selectedNeighborhood}
          onNeighborhoodChange={handleNeighborhoodChange}
        />
      </div>

      {/* Navigation Tabs */}
      <div className="sticky top-16 z-40 bg-surface border-b border-border shadow-property-card">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center space-x-1 overflow-x-auto py-4">
            {navigationSections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-smooth ${
                  activeSection === section.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-text-secondary hover:text-text-primary hover:bg-muted'
                }`}
              >
                <Icon name={section.icon} size={16} />
                <span>{section.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        {/* Overview Section */}
        <section id="overview" className="scroll-mt-32">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-text-primary">Neighborhood Overview</h2>
            <Button variant="outline" iconName="Share" iconPosition="left">
              Share Report
            </Button>
          </div>
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <LifestyleScoring />
            </div>
            <div className="space-y-6">
              <div className="bg-surface rounded-2xl shadow-property-card p-6">
                <h3 className="text-xl font-bold text-text-primary mb-4">Quick Facts</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-text-secondary">Population Density</span>
                    <span className="font-semibold text-text-primary">High</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-text-secondary">Average Age</span>
                    <span className="font-semibold text-text-primary">28 years</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-text-secondary">Connectivity</span>
                    <span className="font-semibold text-success">Excellent</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-text-secondary">Development</span>
                    <span className="font-semibold text-primary">Established</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-surface rounded-2xl shadow-property-card p-6">
                <h3 className="text-xl font-bold text-text-primary mb-4">Best For</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Icon name="Briefcase" size={16} className="text-primary" />
                    <span className="text-text-secondary">Young Professionals</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Users" size={16} className="text-secondary" />
                    <span className="text-text-secondary">Tech Workers</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Coffee" size={16} className="text-accent" />
                    <span className="text-text-secondary">Food Enthusiasts</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Music" size={16} className="text-warning" />
                    <span className="text-text-secondary">Nightlife Lovers</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Lifestyle Section */}
        <section id="lifestyle" className="scroll-mt-32">
          <h2 className="text-3xl font-bold text-text-primary mb-6">Lifestyle Analysis</h2>
          <LifestyleScoring />
        </section>

        {/* Amenities Section */}
        <section id="amenities" className="scroll-mt-32">
          <h2 className="text-3xl font-bold text-text-primary mb-6">Amenities & Facilities</h2>
          <InteractiveAmenityMap />
        </section>

        {/* Commute Section */}
        <section id="commute" className="scroll-mt-32">
          <h2 className="text-3xl font-bold text-text-primary mb-6">Commute & Transportation</h2>
          <CommuteAnalysis />
        </section>

        {/* Community Section */}
        <section id="community" className="scroll-mt-32">
          <h2 className="text-3xl font-bold text-text-primary mb-6">Community Reviews</h2>
          <CommunityInsights />
        </section>

        {/* Market Section */}
        <section id="market" className="scroll-mt-32">
          <h2 className="text-3xl font-bold text-text-primary mb-6">Market Analysis</h2>
          <MarketIntelligence />
        </section>

        {/* Compare Section */}
        <section id="compare" className="scroll-mt-32">
          <h2 className="text-3xl font-bold text-text-primary mb-6">Compare Neighborhoods</h2>
          <NeighborhoodComparison />
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-text-primary text-surface py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="Building2" size={20} color="white" />
                </div>
                <span className="text-xl font-bold">Power House</span>
              </div>
              <p className="text-surface/80 mb-4">
                Discover your perfect neighborhood with intelligent insights and comprehensive analysis.
              </p>
              <div className="flex space-x-4">
                <Icon name="Facebook" size={20} className="text-surface/60 hover:text-surface cursor-pointer" />
                <Icon name="Twitter" size={20} className="text-surface/60 hover:text-surface cursor-pointer" />
                <Icon name="Instagram" size={20} className="text-surface/60 hover:text-surface cursor-pointer" />
                <Icon name="Linkedin" size={20} className="text-surface/60 hover:text-surface cursor-pointer" />
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Explore</h4>
              <div className="space-y-2 text-surface/80">
                <div className="hover:text-surface cursor-pointer">Search Properties</div>
                <div className="hover:text-surface cursor-pointer">Neighborhoods</div>
                <div className="hover:text-surface cursor-pointer">Market Insights</div>
                <div className="hover:text-surface cursor-pointer">Investment Guide</div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <div className="space-y-2 text-surface/80">
                <div className="hover:text-surface cursor-pointer">Help Center</div>
                <div className="hover:text-surface cursor-pointer">Contact Us</div>
                <div className="hover:text-surface cursor-pointer">Privacy Policy</div>
                <div className="hover:text-surface cursor-pointer">Terms of Service</div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Stay Updated</h4>
              <p className="text-surface/80 mb-4">Get the latest neighborhood insights and market trends.</p>
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 bg-surface/10 border border-surface/20 rounded-lg text-surface placeholder-surface/60 focus:outline-none focus:border-primary"
                />
                <Button variant="default" size="sm">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-surface/20 mt-8 pt-8 text-center text-surface/60">
            <p>&copy; {new Date().getFullYear()} Power House. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default NeighborhoodIntelligenceHub;