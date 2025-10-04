import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CommunityInsights = () => {
  const [activeTab, setActiveTab] = useState('reviews');

  const communityStats = {
    totalReviews: 1247,
    averageRating: 4.3,
    safetyRating: 4.5,
    qualityOfLife: 4.2,
    responseRate: 89
  };

  const recentReviews = [
    {
      id: 1,
      user: "Priya Sharma",
      avatar: "https://randomuser.me/api/portraits/women/32.jpg",
      rating: 5,
      date: "2 days ago",
      verified: true,
      duration: "Living here for 2 years",
      review: `Koramangala is fantastic for young professionals. The area has excellent connectivity with metro and bus services. Plenty of restaurants, cafes, and shopping options within walking distance. The only downside is the traffic during peak hours, but overall it's a great place to live.`,
      helpful: 23,
      tags: ["Transport", "Food", "Shopping"]
    },
    {
      id: 2,
      user: "Rajesh Kumar",
      avatar: "https://randomuser.me/api/portraits/men/45.jpg",
      rating: 4,
      date: "5 days ago",
      verified: true,
      duration: "Living here for 6 months",
      review: `Good locality with all basic amenities nearby. The area is safe and well-maintained. However, parking can be a challenge, especially during weekends. The nightlife is vibrant but can get noisy sometimes.`,
      helpful: 18,
      tags: ["Safety", "Amenities", "Parking"]
    },
    {
      id: 3,
      user: "Anita Desai",
      avatar: "https://randomuser.me/api/portraits/women/28.jpg",
      rating: 4,
      date: "1 week ago",
      verified: false,
      duration: "Living here for 1 year",
      review: `Love the food scene here! So many great restaurants and cafes. The area is very walkable and has a young, energetic vibe. Metro connectivity is excellent. Would recommend for anyone working in the tech industry.`,
      helpful: 31,
      tags: ["Food", "Walkability", "Tech"]
    }
  ];

  const safetyMetrics = [
    { metric: "Street Lighting", score: 4.6, icon: "Lightbulb" },
    { metric: "Police Patrolling", score: 4.2, icon: "Shield" },
    { metric: "CCTV Coverage", score: 4.4, icon: "Camera" },
    { metric: "Emergency Response", score: 4.3, icon: "Phone" },
    { metric: "Women Safety", score: 4.5, icon: "Users" },
    { metric: "Crime Rate", score: 4.1, icon: "AlertTriangle" }
  ];

  const qualityOfLifeFactors = [
    { factor: "Air Quality", score: 3.8, trend: "improving", icon: "Wind" },
    { factor: "Noise Levels", score: 3.5, trend: "stable", icon: "Volume2" },
    { factor: "Cleanliness", score: 4.0, trend: "improving", icon: "Trash2" },
    { factor: "Water Supply", score: 4.3, trend: "stable", icon: "Droplets" },
    { factor: "Power Supply", score: 4.5, trend: "stable", icon: "Zap" },
    { factor: "Internet Speed", score: 4.7, trend: "improving", icon: "Wifi" }
  ];

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'improving': return 'TrendingUp';
      case 'declining': return 'TrendingDown';
      default: return 'Minus';
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'improving': return 'text-success';
      case 'declining': return 'text-error';
      default: return 'text-text-secondary';
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Icon
        key={i}
        name="Star"
        size={16}
        className={`${i < rating ? 'text-warning fill-current' : 'text-muted'}`}
      />
    ));
  };

  return (
    <div className="bg-surface rounded-2xl shadow-property-card overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-text-primary">Community Insights</h2>
            <p className="text-text-secondary">Real experiences from residents and visitors</p>
          </div>
          <Button variant="outline" iconName="MessageSquare" iconPosition="left">
            Write Review
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{communityStats.totalReviews}</div>
            <div className="text-sm text-text-secondary">Total Reviews</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning">{communityStats.averageRating}</div>
            <div className="text-sm text-text-secondary">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">{communityStats.safetyRating}</div>
            <div className="text-sm text-text-secondary">Safety Score</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-secondary">{communityStats.qualityOfLife}</div>
            <div className="text-sm text-text-secondary">Quality of Life</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">{communityStats.responseRate}%</div>
            <div className="text-sm text-text-secondary">Response Rate</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex">
          {[
            { id: 'reviews', name: 'Reviews', icon: 'MessageSquare' },
            { id: 'safety', name: 'Safety', icon: 'Shield' },
            { id: 'quality', name: 'Quality of Life', icon: 'Heart' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium transition-smooth ${
                activeTab === tab.id
                  ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name={tab.icon} size={16} />
              <span>{tab.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-6">
        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            {recentReviews.map((review) => (
              <div key={review.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start space-x-4">
                  <Image
                    src={review.avatar}
                    alt={review.user}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-semibold text-text-primary">{review.user}</h4>
                        {review.verified && (
                          <div className="flex items-center space-x-1 text-success">
                            <Icon name="CheckCircle" size={14} />
                            <span className="text-xs">Verified</span>
                          </div>
                        )}
                      </div>
                      <span className="text-sm text-text-secondary">{review.date}</span>
                    </div>
                    
                    <div className="flex items-center space-x-4 mb-2">
                      <div className="flex items-center space-x-1">
                        {renderStars(review.rating)}
                      </div>
                      <span className="text-sm text-text-secondary">{review.duration}</span>
                    </div>
                    
                    <p className="text-text-secondary mb-3">{review.review}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {review.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-muted text-text-secondary text-xs rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <button className="flex items-center space-x-1 text-text-secondary hover:text-text-primary transition-smooth">
                        <Icon name="ThumbsUp" size={14} />
                        <span className="text-sm">{review.helpful}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Safety Tab */}
        {activeTab === 'safety' && (
          <div className="grid md:grid-cols-2 gap-4">
            {safetyMetrics.map((metric, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                    <Icon name={metric.icon} size={18} className="text-success" />
                  </div>
                  <span className="font-medium text-text-primary">{metric.metric}</span>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-success">{metric.score}</div>
                  <div className="flex items-center space-x-1">
                    {renderStars(Math.round(metric.score))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quality of Life Tab */}
        {activeTab === 'quality' && (
          <div className="grid md:grid-cols-2 gap-4">
            {qualityOfLifeFactors.map((factor, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name={factor.icon} size={18} className="text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-text-primary">{factor.factor}</div>
                    <div className={`flex items-center space-x-1 text-sm ${getTrendColor(factor.trend)}`}>
                      <Icon name={getTrendIcon(factor.trend)} size={12} />
                      <span>{factor.trend}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-primary">{factor.score}</div>
                  <div className="flex items-center space-x-1">
                    {renderStars(Math.round(factor.score))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityInsights;