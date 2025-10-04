import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const NeighborhoodComparison = () => {
  const [selectedNeighborhoods, setSelectedNeighborhoods] = useState(['koramangala', 'indiranagar']);
  const [comparisonCriteria, setComparisonCriteria] = useState('overall');

  const neighborhoods = [
    { value: 'koramangala', label: 'Koramangala' },
    { value: 'indiranagar', label: 'Indiranagar' },
    { value: 'whitefield', label: 'Whitefield' },
    { value: 'hsr-layout', label: 'HSR Layout' },
    { value: 'jayanagar', label: 'Jayanagar' },
    { value: 'malleshwaram', label: 'Malleshwaram' }
  ];

  const comparisonData = {
    koramangala: {
      name: 'Koramangala',
      overallScore: 8.5,
      avgRent: 35000,
      avgSale: 9500000,
      safety: 8.5,
      transport: 9.0,
      amenities: 8.8,
      nightlife: 9.2,
      education: 8.0,
      healthcare: 8.3,
      greenSpaces: 6.5,
      costOfLiving: 7.5,
      demographics: {
        youngProfessionals: 65,
        families: 25,
        students: 10
      },
      keyFeatures: [
        'Excellent metro connectivity',
        'Vibrant food scene',
        'Tech hub proximity',
        'Active nightlife'
      ]
    },
    indiranagar: {
      name: 'Indiranagar',
      overallScore: 8.2,
      avgRent: 42000,
      avgSale: 11200000,
      safety: 8.8,
      transport: 8.5,
      amenities: 9.0,
      nightlife: 8.8,
      education: 8.5,
      healthcare: 8.7,
      greenSpaces: 7.2,
      costOfLiving: 6.8,
      demographics: {
        youngProfessionals: 55,
        families: 35,
        students: 10
      },
      keyFeatures: [
        'Upscale shopping areas',
        'Premium restaurants',
        'Cultural venues',
        'Well-established locality'
      ]
    },
    whitefield: {
      name: 'Whitefield',
      overallScore: 7.8,
      avgRent: 28000,
      avgSale: 7800000,
      safety: 8.0,
      transport: 7.2,
      amenities: 8.2,
      nightlife: 6.5,
      education: 8.8,
      healthcare: 8.0,
      greenSpaces: 8.5,
      costOfLiving: 8.2,
      demographics: {
        youngProfessionals: 70,
        families: 25,
        students: 5
      },
      keyFeatures: [
        'IT corridor location',
        'Affordable housing',
        'Good schools',
        'Planned development'
      ]
    }
  };

  const criteriaOptions = [
    { value: 'overall', label: 'Overall Score' },
    { value: 'safety', label: 'Safety & Security' },
    { value: 'transport', label: 'Transportation' },
    { value: 'amenities', label: 'Amenities' },
    { value: 'cost', label: 'Cost of Living' }
  ];

  const getSelectedData = () => {
    return selectedNeighborhoods.map(id => comparisonData[id]).filter(Boolean);
  };

  const getScoreColor = (score) => {
    if (score >= 8.5) return 'text-success';
    if (score >= 7.0) return 'text-warning';
    return 'text-error';
  };

  const getScoreBg = (score) => {
    if (score >= 8.5) return 'bg-success';
    if (score >= 7.0) return 'bg-warning';
    return 'bg-error';
  };

  const formatCurrency = (value) => {
    if (value >= 10000000) {
      return `₹${(value / 10000000).toFixed(1)}Cr`;
    } else if (value >= 100000) {
      return `₹${(value / 100000).toFixed(1)}L`;
    } else {
      return `₹${(value / 1000).toFixed(0)}K`;
    }
  };

  const comparisonMetrics = [
    { key: 'safety', label: 'Safety', icon: 'Shield' },
    { key: 'transport', label: 'Transport', icon: 'Car' },
    { key: 'amenities', label: 'Amenities', icon: 'MapPin' },
    { key: 'nightlife', label: 'Nightlife', icon: 'Music' },
    { key: 'education', label: 'Education', icon: 'GraduationCap' },
    { key: 'healthcare', label: 'Healthcare', icon: 'Heart' },
    { key: 'greenSpaces', label: 'Green Spaces', icon: 'Trees' },
    { key: 'costOfLiving', label: 'Affordability', icon: 'DollarSign' }
  ];

  return (
    <div className="bg-surface rounded-2xl shadow-property-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Neighborhood Comparison</h2>
          <p className="text-text-secondary">Compare areas side-by-side with customizable criteria</p>
        </div>
        <Button variant="outline" iconName="Download" iconPosition="left">
          Export Report
        </Button>
      </div>

      {/* Selection Controls */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Select Neighborhoods (Max 3)
          </label>
          <Select
            options={neighborhoods}
            value={selectedNeighborhoods}
            onChange={setSelectedNeighborhoods}
            multiple
            searchable
            placeholder="Choose neighborhoods to compare"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Comparison Focus
          </label>
          <Select
            options={criteriaOptions}
            value={comparisonCriteria}
            onChange={setComparisonCriteria}
            placeholder="Select comparison criteria"
          />
        </div>
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto">
        <div className="min-w-full">
          {/* Header */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div className="font-semibold text-text-primary">Criteria</div>
            {getSelectedData().map((neighborhood, index) => (
              <div key={index} className="text-center">
                <h3 className="font-bold text-text-primary">{neighborhood.name}</h3>
                <div className={`text-2xl font-bold ${getScoreColor(neighborhood.overallScore)}`}>
                  {neighborhood.overallScore}
                </div>
              </div>
            ))}
          </div>

          {/* Price Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4 p-4 bg-muted rounded-lg">
            <div className="font-medium text-text-primary">Average Rent</div>
            {getSelectedData().map((neighborhood, index) => (
              <div key={index} className="text-center">
                <div className="text-lg font-semibold text-primary">
                  {formatCurrency(neighborhood.avgRent)}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 p-4 bg-muted rounded-lg">
            <div className="font-medium text-text-primary">Average Sale Price</div>
            {getSelectedData().map((neighborhood, index) => (
              <div key={index} className="text-center">
                <div className="text-lg font-semibold text-secondary">
                  {formatCurrency(neighborhood.avgSale)}
                </div>
              </div>
            ))}
          </div>

          {/* Metrics Comparison */}
          <div className="space-y-4">
            {comparisonMetrics.map((metric) => (
              <div key={metric.key} className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-2">
                  <Icon name={metric.icon} size={18} className="text-primary" />
                  <span className="font-medium text-text-primary">{metric.label}</span>
                </div>
                {getSelectedData().map((neighborhood, index) => (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center space-x-2">
                      <div className={`text-lg font-semibold ${getScoreColor(neighborhood[metric.key])}`}>
                        {neighborhood[metric.key]}
                      </div>
                      <div className="w-16 bg-muted rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${getScoreBg(neighborhood[metric.key])}`}
                          style={{ width: `${(neighborhood[metric.key] / 10) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Demographics */}
          <div className="mt-6 p-4 bg-canvas rounded-lg">
            <h4 className="font-semibold text-text-primary mb-4">Demographics Breakdown</h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="font-medium text-text-primary">Resident Types</div>
              {getSelectedData().map((neighborhood, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Young Professionals</span>
                    <span className="font-medium">{neighborhood.demographics.youngProfessionals}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Families</span>
                    <span className="font-medium">{neighborhood.demographics.families}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Students</span>
                    <span className="font-medium">{neighborhood.demographics.students}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Features */}
          <div className="mt-6 p-4 bg-canvas rounded-lg">
            <h4 className="font-semibold text-text-primary mb-4">Key Features</h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="font-medium text-text-primary">Highlights</div>
              {getSelectedData().map((neighborhood, index) => (
                <div key={index} className="space-y-2">
                  {neighborhood.keyFeatures.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <Icon name="Check" size={14} className="text-success" />
                      <span className="text-sm text-text-secondary">{feature}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NeighborhoodComparison;