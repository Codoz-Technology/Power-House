import React from 'react';
import Icon from '../../../components/AppIcon';

const DashboardStats = () => {
  const stats = [
    {
      id: 1,
      title: "Saved Properties",
      value: "24",
      change: "+3 this week",
      changeType: "positive",
      icon: "Heart",
      color: "bg-red-50 text-red-600"
    },
    {
      id: 2,
      title: "Active Searches",
      value: "8",
      change: "2 new matches",
      changeType: "positive",
      icon: "Search",
      color: "bg-blue-50 text-blue-600"
    },
    {
      id: 3,
      title: "Property Inquiries",
      value: "12",
      change: "5 pending replies",
      changeType: "neutral",
      icon: "MessageCircle",
      color: "bg-green-50 text-green-600"
    },
    {
      id: 4,
      title: "Scheduled Viewings",
      value: "3",
      change: "Next: Tomorrow 2 PM",
      changeType: "neutral",
      icon: "Calendar",
      color: "bg-purple-50 text-purple-600"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div key={stat.id} className="bg-surface rounded-lg border border-border p-6 shadow-property-card">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-text-secondary">{stat.title}</p>
              <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
              <p className={`text-xs mt-2 ${
                stat.changeType === 'positive' ? 'text-success' : 
                stat.changeType === 'negative' ? 'text-error' : 'text-text-secondary'
              }`}>
                {stat.change}
              </p>
            </div>
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
              <Icon name={stat.icon} size={20} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;