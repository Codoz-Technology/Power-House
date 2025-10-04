import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MarketIntelligence = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('1year');
  const [propertyType, setPropertyType] = useState('all');

  const priceTrendData = [
    { month: 'Jan 2024', rent: 32000, sale: 8500000 },
    { month: 'Feb 2024', rent: 33000, sale: 8700000 },
    { month: 'Mar 2024', rent: 34000, sale: 8900000 },
    { month: 'Apr 2024', rent: 35000, sale: 9100000 },
    { month: 'May 2024', rent: 36000, sale: 9300000 },
    { month: 'Jun 2024', rent: 37000, sale: 9500000 },
    { month: 'Jul 2024', rent: 38000, sale: 9700000 }
  ];

  const propertyTypeData = [
    { type: '1 BHK', count: 245, avgRent: 28000, avgSale: 6500000 },
    { type: '2 BHK', count: 389, avgRent: 42000, avgSale: 9200000 },
    { type: '3 BHK', count: 156, avgRent: 65000, avgSale: 14500000 },
    { type: '4+ BHK', count: 78, avgRent: 95000, avgSale: 22000000 }
  ];

  const investmentData = [
    { name: 'Rental Yield', value: 3.2, color: '#2563EB' },
    { name: 'Capital Appreciation', value: 8.5, color: '#059669' },
    { name: 'Market Liquidity', value: 7.8, color: '#DC2626' },
    { name: 'Investment Score', value: 8.1, color: '#7C3AED' }
  ];

  const demandSupplyData = [
    { month: 'Jan', demand: 450, supply: 320 },
    { month: 'Feb', demand: 480, supply: 340 },
    { month: 'Mar', demand: 520, supply: 380 },
    { month: 'Apr', demand: 580, supply: 420 },
    { month: 'May', demand: 620, supply: 450 },
    { month: 'Jun', demand: 680, supply: 480 },
    { month: 'Jul', demand: 720, supply: 520 }
  ];

  const marketInsights = [
    {
      title: "Price Growth",
      value: "+12.5%",
      trend: "up",
      description: "Year-over-year price increase",
      icon: "TrendingUp",
      color: "text-success"
    },
    {
      title: "Rental Yield",
      value: "3.2%",
      trend: "stable",
      description: "Annual rental return",
      icon: "Percent",
      color: "text-primary"
    },
    {
      title: "Days on Market",
      value: "18 days",
      trend: "down",
      description: "Average time to rent/sell",
      icon: "Calendar",
      color: "text-warning"
    },
    {
      title: "Inventory Level",
      value: "Medium",
      trend: "stable",
      description: "Property availability",
      icon: "Package",
      color: "text-secondary"
    }
  ];

  const formatCurrency = (value) => {
    if (value >= 10000000) {
      return `₹${(value / 10000000).toFixed(1)}Cr`;
    } else if (value >= 100000) {
      return `₹${(value / 100000).toFixed(1)}L`;
    } else {
      return `₹${(value / 1000).toFixed(0)}K`;
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return 'TrendingUp';
      case 'down': return 'TrendingDown';
      default: return 'Minus';
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return 'text-success';
      case 'down': return 'text-error';
      default: return 'text-text-secondary';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-surface rounded-2xl shadow-property-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-text-primary">Market Intelligence</h2>
            <p className="text-text-secondary">Real estate trends and investment insights</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant={selectedPeriod === '6months' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedPeriod('6months')}
            >
              6M
            </Button>
            <Button
              variant={selectedPeriod === '1year' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedPeriod('1year')}
            >
              1Y
            </Button>
            <Button
              variant={selectedPeriod === '3years' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedPeriod('3years')}
            >
              3Y
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {marketInsights.map((insight, index) => (
            <div key={index} className="bg-muted rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <Icon name={insight.icon} size={20} className={insight.color} />
                <div className={`flex items-center space-x-1 ${getTrendColor(insight.trend)}`}>
                  <Icon name={getTrendIcon(insight.trend)} size={14} />
                </div>
              </div>
              <div className="text-2xl font-bold text-text-primary mb-1">{insight.value}</div>
              <div className="text-sm text-text-secondary">{insight.description}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Price Trends */}
      <div className="bg-surface rounded-2xl shadow-property-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-text-primary">Price Trends</h3>
          <div className="flex items-center space-x-2">
            <Button
              variant={propertyType === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setPropertyType('all')}
            >
              All Types
            </Button>
            <Button
              variant={propertyType === 'rent' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setPropertyType('rent')}
            >
              Rent
            </Button>
            <Button
              variant={propertyType === 'sale' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setPropertyType('sale')}
            >
              Sale
            </Button>
          </div>
        </div>

        <div className="h-80" aria-label="Price Trends Chart">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={priceTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" tickFormatter={formatCurrency} />
              <Tooltip 
                formatter={(value, name) => [formatCurrency(value), name === 'rent' ? 'Rent' : 'Sale Price']}
                labelStyle={{ color: '#111827' }}
                contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB' }}
              />
              {(propertyType === 'all' || propertyType === 'rent') && (
                <Line type="monotone" dataKey="rent" stroke="#2563EB" strokeWidth={2} dot={{ fill: '#2563EB' }} />
              )}
              {(propertyType === 'all' || propertyType === 'sale') && (
                <Line type="monotone" dataKey="sale" stroke="#059669" strokeWidth={2} dot={{ fill: '#059669' }} />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Property Type Analysis */}
        <div className="bg-surface rounded-2xl shadow-property-card p-6">
          <h3 className="text-xl font-bold text-text-primary mb-6">Property Type Analysis</h3>
          
          <div className="space-y-4">
            {propertyTypeData.map((property, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div>
                  <h4 className="font-semibold text-text-primary">{property.type}</h4>
                  <p className="text-sm text-text-secondary">{property.count} properties</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-text-secondary">Avg Rent</div>
                  <div className="font-semibold text-primary">{formatCurrency(property.avgRent)}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-text-secondary">Avg Sale</div>
                  <div className="font-semibold text-secondary">{formatCurrency(property.avgSale)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Demand vs Supply */}
        <div className="bg-surface rounded-2xl shadow-property-card p-6">
          <h3 className="text-xl font-bold text-text-primary mb-6">Demand vs Supply</h3>
          
          <div className="h-64" aria-label="Demand vs Supply Chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={demandSupplyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB' }}
                />
                <Bar dataKey="demand" fill="#2563EB" name="Demand" />
                <Bar dataKey="supply" fill="#059669" name="Supply" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Investment Potential */}
      <div className="bg-surface rounded-2xl shadow-property-card p-6">
        <h3 className="text-xl font-bold text-text-primary mb-6">Investment Potential</h3>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Investment Metrics</h4>
            <div className="space-y-4">
              {investmentData.map((metric, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-text-secondary">{metric.name}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-muted rounded-full h-2">
                      <div 
                        className="h-2 rounded-full transition-all duration-500"
                        style={{ 
                          width: `${(metric.value / 10) * 100}%`,
                          backgroundColor: metric.color
                        }}
                      ></div>
                    </div>
                    <span className="font-semibold text-text-primary w-12">{metric.value}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Investment Recommendations</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-3 bg-success/10 rounded-lg">
                <Icon name="CheckCircle" size={16} className="text-success mt-0.5" />
                <div>
                  <div className="font-medium text-text-primary">Strong Rental Demand</div>
                  <div className="text-sm text-text-secondary">High occupancy rates and steady rental income</div>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-warning/10 rounded-lg">
                <Icon name="AlertCircle" size={16} className="text-warning mt-0.5" />
                <div>
                  <div className="font-medium text-text-primary">Moderate Price Growth</div>
                  <div className="text-sm text-text-secondary">Steady appreciation with market stability</div>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-primary/10 rounded-lg">
                <Icon name="Info" size={16} className="text-primary mt-0.5" />
                <div>
                  <div className="font-medium text-text-primary">Future Development</div>
                  <div className="text-sm text-text-secondary">Upcoming infrastructure projects may boost values</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketIntelligence;