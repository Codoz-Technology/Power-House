import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MarketInsights = () => {
  const priceData = [
    { month: 'Jan', rent: 45000, sale: 85 },
    { month: 'Feb', rent: 47000, sale: 88 },
    { month: 'Mar', rent: 46000, sale: 87 },
    { month: 'Apr', rent: 48000, sale: 90 },
    { month: 'May', rent: 50000, sale: 92 },
    { month: 'Jun', rent: 52000, sale: 95 },
    { month: 'Jul', rent: 51000, sale: 93 }
  ];

  const demandData = [
    { area: 'Bandra', demand: 85, supply: 45 },
    { area: 'Andheri', demand: 78, supply: 62 },
    { area: 'Worli', demand: 92, supply: 35 },
    { area: 'Powai', demand: 70, supply: 55 },
    { area: 'Malad', demand: 65, supply: 70 }
  ];

  const propertyTypeData = [
    { name: '1 BHK', value: 25, color: '#2563EB' },
    { name: '2 BHK', value: 45, color: '#059669' },
    { name: '3 BHK', value: 20, color: '#DC2626' },
    { name: '4+ BHK', value: 10, color: '#7C3AED' }
  ];

  const insights = [
    {
      id: 1,
      title: "Price Drop Alert",
      description: "3 properties in your saved searches have reduced prices by 5-8%",
      type: "opportunity",
      icon: "TrendingDown",
      color: "text-success",
      bgColor: "bg-success/10",
      action: "View Properties"
    },
    {
      id: 2,
      title: "High Demand Area",
      description: "Worli shows 92% demand vs 35% supply - act fast on listings",
      type: "market",
      icon: "TrendingUp",
      color: "text-warning",
      bgColor: "bg-warning/10",
      action: "Explore Worli"
    },
    {
      id: 3,
      title: "Investment Opportunity",
      description: "2BHK properties in Andheri showing 12% YoY appreciation",
      type: "investment",
      icon: "Target",
      color: "text-primary",
      bgColor: "bg-primary/10",
      action: "View Analysis"
    },
    {
      id: 4,
      title: "New Listings Match",
      description: "5 new properties match your \'Family Home Bangalore\' search",
      type: "match",
      icon: "Search",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      action: "View Matches"
    }
  ];

  const recommendations = [
    {
      id: 1,
      title: "Expand Search Radius",
      description: "Consider areas within 2km of your preferred locations for 15% more options",
      impact: "15% more options",
      effort: "Low"
    },
    {
      id: 2,
      title: "Adjust Budget Range",
      description: "Increasing budget by ₹5,000 opens 40% more properties in your area",
      impact: "40% more properties",
      effort: "Medium"
    },
    {
      id: 3,
      title: "Consider 1.5 BHK",
      description: "1.5 BHK options offer 25% better value in your preferred locations",
      impact: "25% better value",
      effort: "Low"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Market Insights Cards */}
      <div className="bg-surface rounded-lg border border-border shadow-property-card">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-text-primary">Market Insights</h2>
            <Button variant="ghost" size="sm" iconName="RefreshCw" iconPosition="left">
              Refresh
            </Button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {insights.map((insight) => (
              <div key={insight.id} className={`p-4 rounded-lg border ${insight.bgColor} border-border`}>
                <div className="flex items-start space-x-3">
                  <div className={`w-10 h-10 rounded-lg ${insight.bgColor} flex items-center justify-center`}>
                    <Icon name={insight.icon} size={20} className={insight.color} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-text-primary">{insight.title}</h3>
                    <p className="text-sm text-text-secondary mt-1">{insight.description}</p>
                    <Button variant="ghost" size="sm" className={`mt-2 ${insight.color} hover:${insight.bgColor}`}>
                      {insight.action}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Price Trends Chart */}
      <div className="bg-surface rounded-lg border border-border shadow-property-card">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-text-primary">Price Trends - Your Search Areas</h3>
        </div>
        <div className="p-6">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={priceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="rent" 
                  stroke="#2563EB" 
                  strokeWidth={2}
                  name="Avg Rent (₹)"
                />
                <Line 
                  type="monotone" 
                  dataKey="sale" 
                  stroke="#059669" 
                  strokeWidth={2}
                  name="Avg Sale (₹L)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Demand vs Supply */}
        <div className="bg-surface rounded-lg border border-border shadow-property-card">
          <div className="p-6 border-b border-border">
            <h3 className="text-lg font-semibold text-text-primary">Demand vs Supply</h3>
          </div>
          <div className="p-6">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={demandData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="area" stroke="#6B7280" />
                  <YAxis stroke="#6B7280" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#FFFFFF', 
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="demand" fill="#2563EB" name="Demand %" />
                  <Bar dataKey="supply" fill="#059669" name="Supply %" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Property Type Distribution */}
        <div className="bg-surface rounded-lg border border-border shadow-property-card">
          <div className="p-6 border-b border-border">
            <h3 className="text-lg font-semibold text-text-primary">Property Type Distribution</h3>
          </div>
          <div className="p-6">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={propertyTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {propertyTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#FFFFFF', 
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {propertyTypeData.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-text-secondary">{item.name} ({item.value}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Personalized Recommendations */}
      <div className="bg-surface rounded-lg border border-border shadow-property-card">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-text-primary">Personalized Recommendations</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {recommendations.map((rec) => (
              <div key={rec.id} className="p-4 border border-border rounded-lg hover:bg-muted transition-smooth">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-text-primary">{rec.title}</h4>
                    <p className="text-sm text-text-secondary mt-1">{rec.description}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="text-xs text-success font-medium">
                        <Icon name="TrendingUp" size={12} className="inline mr-1" />
                        {rec.impact}
                      </span>
                      <span className={`text-xs font-medium ${
                        rec.effort === 'Low' ? 'text-success' : 
                        rec.effort === 'Medium' ? 'text-warning' : 'text-error'
                      }`}>
                        <Icon name="Zap" size={12} className="inline mr-1" />
                        {rec.effort} effort
                      </span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" iconName="ArrowRight" iconPosition="right">
                    Apply
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketInsights;