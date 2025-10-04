import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const MarketInsightsDashboard = () => {
  const [selectedCity, setSelectedCity] = useState('bangalore');
  const [selectedTimeframe, setSelectedTimeframe] = useState('6months');

  const cityOptions = [
    { value: 'bangalore', label: 'Bangalore' },
    { value: 'mumbai', label: 'Mumbai' },
    { value: 'delhi', label: 'Delhi' },
    { value: 'chennai', label: 'Chennai' },
    { value: 'hyderabad', label: 'Hyderabad' },
    { value: 'kolkata', label: 'Kolkata' }
  ];

  const timeframeOptions = [
    { value: '3months', label: 'Last 3 Months' },
    { value: '6months', label: 'Last 6 Months' },
    { value: '1year', label: 'Last 1 Year' },
    { value: '2years', label: 'Last 2 Years' }
  ];

  const trendingNeighborhoods = [
    { name: 'Koramangala', growth: '+18%', avgPrice: '₹85L', demand: 'High' },
    { name: 'Whitefield', growth: '+15%', avgPrice: '₹65L', demand: 'High' },
    { name: 'HSR Layout', growth: '+12%', avgPrice: '₹78L', demand: 'Medium' },
    { name: 'Indiranagar', growth: '+10%', avgPrice: '₹95L', demand: 'Medium' },
    { name: 'Electronic City', growth: '+8%', avgPrice: '₹55L', demand: 'Low' }
  ];

  const priceMovementData = [
    { month: 'Jan', rent: 32000, sale: 7500000 },
    { month: 'Feb', rent: 33500, sale: 7800000 },
    { month: 'Mar', rent: 35000, sale: 8100000 },
    { month: 'Apr', rent: 36200, sale: 8350000 },
    { month: 'May', rent: 37800, sale: 8600000 },
    { month: 'Jun', rent: 39000, sale: 8850000 }
  ];

  const inventoryData = [
    { name: '1 BHK', value: 25, color: '#2563EB' },
    { name: '2 BHK', value: 40, color: '#059669' },
    { name: '3 BHK', value: 25, color: '#DC2626' },
    { name: '4+ BHK', value: 10, color: '#7C3AED' }
  ];

  const demandSupplyData = [
    { area: 'Koramangala', demand: 85, supply: 65 },
    { area: 'Whitefield', demand: 78, supply: 82 },
    { area: 'HSR Layout', demand: 72, supply: 68 },
    { area: 'Indiranagar', demand: 90, supply: 55 },
    { area: 'Electronic City', demand: 65, supply: 75 }
  ];

  const marketStats = [
    {
      title: 'Active Listings',
      value: '12,450',
      change: '+8.5%',
      trend: 'up',
      icon: 'Building'
    },
    {
      title: 'Avg. Days on Market',
      value: '28',
      change: '-12%',
      trend: 'down',
      icon: 'Clock'
    },
    {
      title: 'Price Appreciation',
      value: '12.3%',
      change: '+2.1%',
      trend: 'up',
      icon: 'TrendingUp'
    },
    {
      title: 'Rental Yield',
      value: '3.2%',
      change: '+0.4%',
      trend: 'up',
      icon: 'Percent'
    }
  ];

  const getDemandColor = (demand) => {
    if (demand === 'High') return 'text-success bg-success/10';
    if (demand === 'Medium') return 'text-warning bg-warning/10';
    return 'text-error bg-error/10';
  };

  const formatCurrency = (value) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(0)}L`;
    return `₹${(value / 1000).toFixed(0)}K`;
  };

  return (
    <section className="py-16 bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text-primary mb-4">
            Market Intelligence Hub
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Real-time market insights, price trends, and data-driven analytics to make informed property decisions
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 max-w-md mx-auto">
          <Select
            label="City"
            options={cityOptions}
            value={selectedCity}
            onChange={setSelectedCity}
          />
          <Select
            label="Timeframe"
            options={timeframeOptions}
            value={selectedTimeframe}
            onChange={setSelectedTimeframe}
          />
        </div>

        {/* Market Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {marketStats.map((stat, index) => (
            <div key={index} className="bg-surface rounded-xl p-6 shadow-property-card border border-border">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name={stat.icon} size={24} className="text-primary" />
                </div>
                <div className={`flex items-center text-sm ${
                  stat.trend === 'up' ? 'text-success' : 'text-error'
                }`}>
                  <Icon 
                    name={stat.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} 
                    size={16} 
                    className="mr-1" 
                  />
                  {stat.change}
                </div>
              </div>
              <div className="text-2xl font-bold text-text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-text-secondary">
                {stat.title}
              </div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Price Movement Chart */}
          <div className="bg-surface rounded-xl p-6 shadow-property-card border border-border">
            <h3 className="text-lg font-semibold text-text-primary mb-6">
              Price Movement Trends
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={priceMovementData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" stroke="#6B7280" />
                  <YAxis stroke="#6B7280" tickFormatter={formatCurrency} />
                  <Tooltip 
                    formatter={(value, name) => [
                      formatCurrency(value), 
                      name === 'rent' ? 'Avg. Rent' : 'Avg. Sale Price'
                    ]}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="rent" 
                    stroke="#2563EB" 
                    strokeWidth={3}
                    dot={{ fill: '#2563EB', strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="sale" 
                    stroke="#059669" 
                    strokeWidth={3}
                    dot={{ fill: '#059669', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Inventory Distribution */}
          <div className="bg-surface rounded-xl p-6 shadow-property-card border border-border">
            <h3 className="text-lg font-semibold text-text-primary mb-6">
              Property Type Distribution
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={inventoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {inventoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, 'Share']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              {inventoryData.map((item, index) => (
                <div key={index} className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-text-secondary">
                    {item.name}: {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Demand Supply Analysis */}
        <div className="bg-surface rounded-xl p-6 shadow-property-card border border-border mb-12">
          <h3 className="text-lg font-semibold text-text-primary mb-6">
            Demand vs Supply Analysis
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={demandSupplyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="area" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip />
                <Bar dataKey="demand" fill="#2563EB" name="Demand" />
                <Bar dataKey="supply" fill="#059669" name="Supply" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trending Neighborhoods */}
        <div className="bg-surface rounded-xl p-6 shadow-property-card border border-border">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-text-primary">
              Trending Neighborhoods
            </h3>
            <Button variant="ghost" size="sm" iconName="TrendingUp" iconPosition="left">
              View All Trends
            </Button>
          </div>
          
          <div className="space-y-4">
            {trendingNeighborhoods.map((neighborhood, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">
                      {index + 1}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-text-primary">
                      {neighborhood.name}
                    </div>
                    <div className="text-sm text-text-secondary">
                      Avg. Price: {neighborhood.avgPrice}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${getDemandColor(neighborhood.demand)}`}>
                    {neighborhood.demand} Demand
                  </div>
                  <div className="flex items-center text-success font-semibold">
                    <Icon name="TrendingUp" size={16} className="mr-1" />
                    {neighborhood.growth}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketInsightsDashboard;