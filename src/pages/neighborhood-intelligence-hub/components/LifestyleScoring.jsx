import React from 'react';
import Icon from '../../../components/AppIcon';

const LifestyleScoring = () => {
  const lifestyleMetrics = [
    {
      category: "Safety & Security",
      score: 8.5,
      icon: "Shield",
      color: "text-success",
      bgColor: "bg-success/10",
      details: [
        "24/7 Security presence",
        "Well-lit streets",
        "Low crime rate",
        "Emergency services nearby"
      ]
    },
    {
      category: "Transportation",
      score: 7.8,
      icon: "Car",
      color: "text-primary",
      bgColor: "bg-primary/10",
      details: [
        "Metro connectivity",
        "Bus routes available",
        "Taxi/Auto availability",
        "Parking facilities"
      ]
    },
    {
      category: "Entertainment",
      score: 9.2,
      icon: "Music",
      color: "text-accent",
      bgColor: "bg-accent/10",
      details: [
        "Restaurants & cafes",
        "Shopping malls",
        "Movie theaters",
        "Nightlife options"
      ]
    },
    {
      category: "Healthcare",
      score: 8.0,
      icon: "Heart",
      color: "text-error",
      bgColor: "bg-error/10",
      details: [
        "Hospitals nearby",
        "Clinics & pharmacies",
        "Specialist doctors",
        "Emergency care"
      ]
    },
    {
      category: "Education",
      score: 8.7,
      icon: "GraduationCap",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      details: [
        "Schools & colleges",
        "Libraries",
        "Coaching centers",
        "Educational facilities"
      ]
    },
    {
      category: "Green Spaces",
      score: 6.5,
      icon: "Trees",
      color: "text-success",
      bgColor: "bg-success/10",
      details: [
        "Parks & gardens",
        "Jogging tracks",
        "Recreational areas",
        "Air quality"
      ]
    }
  ];

  const getScoreColor = (score) => {
    if (score >= 8.5) return "text-success";
    if (score >= 7.0) return "text-warning";
    return "text-error";
  };

  const getProgressWidth = (score) => `${(score / 10) * 100}%`;

  return (
    <div className="bg-surface rounded-2xl shadow-property-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Lifestyle Scoring</h2>
          <p className="text-text-secondary">Comprehensive area analysis based on key lifestyle factors</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-primary">8.1</div>
          <div className="text-sm text-text-secondary">Overall Score</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lifestyleMetrics.map((metric, index) => (
          <div key={index} className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-lg ${metric.bgColor} flex items-center justify-center`}>
                  <Icon name={metric.icon} size={20} className={metric.color} />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">{metric.category}</h3>
                </div>
              </div>
              <div className={`text-xl font-bold ${getScoreColor(metric.score)}`}>
                {metric.score}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${
                  metric.score >= 8.5 ? 'bg-success' : 
                  metric.score >= 7.0 ? 'bg-warning' : 'bg-error'
                }`}
                style={{ width: getProgressWidth(metric.score) }}
              ></div>
            </div>

            {/* Details */}
            <div className="space-y-2">
              {metric.details.map((detail, detailIndex) => (
                <div key={detailIndex} className="flex items-center space-x-2">
                  <Icon name="Check" size={14} className="text-success" />
                  <span className="text-sm text-text-secondary">{detail}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Score Interpretation */}
      <div className="mt-8 p-4 bg-muted rounded-lg">
        <h4 className="font-semibold text-text-primary mb-2">Score Interpretation</h4>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <span className="text-text-secondary">8.5+ Excellent</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-warning rounded-full"></div>
            <span className="text-text-secondary">7.0-8.4 Good</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-error rounded-full"></div>
            <span className="text-text-secondary">&lt;7.0 Needs Improvement</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LifestyleScoring;