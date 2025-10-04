import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CommuteAnalysis = () => {
  const [selectedDestination, setSelectedDestination] = useState('whitefield');

  const destinations = [
    { id: 'whitefield', name: 'Whitefield Tech Park', type: 'IT Hub' },
    { id: 'electronic-city', name: 'Electronic City', type: 'IT Hub' },
    { id: 'mg-road', name: 'MG Road', type: 'Business District' },
    { id: 'airport', name: 'Kempegowda Airport', type: 'Airport' },
    { id: 'railway', name: 'Bangalore City Railway', type: 'Railway Station' }
  ];

  const commuteOptions = {
    whitefield: [
      {
        mode: 'Metro + Bus',
        duration: '45 min',
        cost: '₹35',
        icon: 'Train',
        color: 'text-primary',
        bgColor: 'bg-primary/10',
        steps: [
          'Walk to Koramangala Metro (6 min)',
          'Metro to Baiyappanahalli (25 min)',
          'Bus to Whitefield (14 min)'
        ],
        peakTime: '65 min',
        frequency: 'Every 5 min'
      },
      {
        mode: 'Cab/Taxi',
        duration: '35 min',
        cost: '₹280',
        icon: 'Car',
        color: 'text-warning',
        bgColor: 'bg-warning/10',
        steps: [
          'Direct route via Outer Ring Road',
          'Traffic dependent timing'
        ],
        peakTime: '55 min',
        frequency: 'On demand'
      },
      {
        mode: 'Bus',
        duration: '55 min',
        cost: '₹25',
        icon: 'Bus',
        color: 'text-secondary',
        bgColor: 'bg-secondary/10',
        steps: [
          'Walk to bus stop (3 min)',
          'Direct bus to Whitefield (52 min)'
        ],
        peakTime: '75 min',
        frequency: 'Every 15 min'
      },
      {
        mode: 'Two Wheeler',
        duration: '30 min',
        cost: '₹45',
        icon: 'Bike',
        color: 'text-accent',
        bgColor: 'bg-accent/10',
        steps: [
          'Direct route via ORR',
          'Fuel cost estimate'
        ],
        peakTime: '50 min',
        frequency: 'Personal'
      }
    ]
  };

  const trafficPatterns = [
    { time: '6:00 AM', level: 'Low', color: 'bg-success', percentage: 20 },
    { time: '8:00 AM', level: 'High', color: 'bg-error', percentage: 85 },
    { time: '10:00 AM', level: 'Medium', color: 'bg-warning', percentage: 45 },
    { time: '12:00 PM', level: 'Medium', color: 'bg-warning', percentage: 55 },
    { time: '2:00 PM', level: 'Low', color: 'bg-success', percentage: 30 },
    { time: '6:00 PM', level: 'High', color: 'bg-error', percentage: 90 },
    { time: '8:00 PM', level: 'Medium', color: 'bg-warning', percentage: 40 },
    { time: '10:00 PM', level: 'Low', color: 'bg-success', percentage: 15 }
  ];

  const currentOptions = commuteOptions[selectedDestination] || commuteOptions.whitefield;

  return (
    <div className="bg-surface rounded-2xl shadow-property-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Commute Analysis</h2>
          <p className="text-text-secondary">Travel options and time estimates to major destinations</p>
        </div>
        <Button variant="outline" iconName="Calculator" iconPosition="left">
          Calculate Route
        </Button>
      </div>

      {/* Destination Selector */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-text-primary mb-3">Select Destination</h3>
        <div className="flex flex-wrap gap-2">
          {destinations.map((destination) => (
            <button
              key={destination.id}
              onClick={() => setSelectedDestination(destination.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
                selectedDestination === destination.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-text-secondary hover:text-text-primary hover:bg-muted/80'
              }`}
            >
              <div>{destination.name}</div>
              <div className="text-xs opacity-75">{destination.type}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Commute Options */}
      <div className="grid md:grid-cols-2 gap-4 mb-8">
        {currentOptions.map((option, index) => (
          <div key={index} className="border border-border rounded-lg p-4 hover:shadow-property-card transition-smooth">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-lg ${option.bgColor} flex items-center justify-center`}>
                  <Icon name={option.icon} size={20} className={option.color} />
                </div>
                <div>
                  <h4 className="font-semibold text-text-primary">{option.mode}</h4>
                  <p className="text-sm text-text-secondary">Frequency: {option.frequency}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-text-primary">{option.duration}</div>
                <div className="text-sm text-text-secondary">{option.cost}</div>
              </div>
            </div>

            <div className="space-y-2 mb-3">
              {option.steps.map((step, stepIndex) => (
                <div key={stepIndex} className="flex items-center space-x-2">
                  <Icon name="ArrowRight" size={12} className="text-text-secondary" />
                  <span className="text-sm text-text-secondary">{step}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs text-text-secondary pt-2 border-t border-border">
              <span>Peak time: {option.peakTime}</span>
              <span>Off-peak: {option.duration}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Traffic Patterns */}
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Traffic Patterns</h3>
        <div className="bg-muted rounded-lg p-4">
          <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
            {trafficPatterns.map((pattern, index) => (
              <div key={index} className="text-center">
                <div className="text-xs text-text-secondary mb-1">{pattern.time}</div>
                <div className="h-16 bg-canvas rounded flex items-end justify-center p-1">
                  <div 
                    className={`w-full ${pattern.color} rounded-sm transition-all duration-500`}
                    style={{ height: `${pattern.percentage}%` }}
                  ></div>
                </div>
                <div className="text-xs text-text-secondary mt-1">{pattern.level}</div>
              </div>
            ))}
          </div>
          
          <div className="flex items-center justify-center space-x-6 mt-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded"></div>
              <span className="text-text-secondary">Low Traffic</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded"></div>
              <span className="text-text-secondary">Medium Traffic</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-error rounded"></div>
              <span className="text-text-secondary">High Traffic</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommuteAnalysis;