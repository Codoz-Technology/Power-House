import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const InquiryTracking = () => {
  const [inquiries, setInquiries] = useState([
    {
      id: 1,
      propertyTitle: "Luxury 3BHK Penthouse",
      propertyLocation: "Worli, Mumbai", 
      propertyImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=100&h=100&fit=crop",
      ownerName: "Rajesh Sharma",
      ownerPhone: "+91 98765 43210",
      inquiryDate: "2025-07-12",
      lastResponse: "2025-07-14",
      status: "Responded",
      statusColor: "text-success",
      messages: [
        {
          id: 1,
          sender: "You",
          message: "Hi, I'm interested in viewing this property. Is it available for a visit this weekend?",
          timestamp: "2025-07-12 10:30 AM",
          type: "sent"
        },
        {
          id: 2,
          sender: "Rajesh Sharma",
          message: "Hello! Yes, the property is available. We can schedule a visit on Saturday at 2 PM. Would that work for you?",
          timestamp: "2025-07-12 2:15 PM",
          type: "received"
        },
        {
          id: 3,
          sender: "You",
          message: "Perfect! Saturday 2 PM works for me. Could you please share the exact address?",
          timestamp: "2025-07-12 3:45 PM",
          type: "sent"
        },
        {
          id: 4,
          sender: "Rajesh Sharma",
          message: "Sure! The address is Tower A, 15th Floor, Worli Sea Face. I'll send you the location pin. Looking forward to meeting you.",
          timestamp: "2025-07-14 9:20 AM",
          type: "received"
        }
      ],
      nextAction: "Visit scheduled for tomorrow 2 PM",
      priority: "high"
    },
    {
      id: 2,
      propertyTitle: "Modern 2BHK Apartment",
      propertyLocation: "Indiranagar, Bangalore",
      propertyImage: "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?w=100&h=100&fit=crop",
      ownerName: "Priya Nair",
      ownerPhone: "+91 87654 32109",
      inquiryDate: "2025-07-10",
      lastResponse: "2025-07-11",
      status: "Awaiting Response",
      statusColor: "text-warning",
      messages: [
        {
          id: 1,
          sender: "You",
          message: "Hello, I saw your 2BHK apartment listing. Can you tell me more about the amenities and parking availability?",
          timestamp: "2025-07-10 4:20 PM",
          type: "sent"
        },
        {
          id: 2,
          sender: "Priya Nair",
          message: "Hi! The apartment comes with gym, swimming pool, and covered parking. It's fully furnished with modern appliances.",
          timestamp: "2025-07-11 11:30 AM",
          type: "received"
        },
        {
          id: 3,
          sender: "You",
          message: "That sounds great! What's the security deposit and are pets allowed?",
          timestamp: "2025-07-11 1:15 PM",
          type: "sent"
        }
      ],
      nextAction: "Follow up on security deposit query",
      priority: "medium"
    },
    {
      id: 3,
      propertyTitle: "Spacious 4BHK Villa",
      propertyLocation: "Gurgaon Sector 56",
      propertyImage: "https://images.pixabay.com/photo/2016/06/24/10/47/house-1477041_1280.jpg?w=100&h=100&fit=crop",
      ownerName: "Amit Gupta",
      ownerPhone: "+91 76543 21098",
      inquiryDate: "2025-07-08",
      lastResponse: "2025-07-08",
      status: "No Response",
      statusColor: "text-error",
      messages: [
        {
          id: 1,
          sender: "You",
          message: "Hi, I'm interested in your 4BHK villa. Could we schedule a viewing? I'm looking for a family home with good schools nearby.",
          timestamp: "2025-07-08 6:45 PM",
          type: "sent"
        }
      ],
      nextAction: "Send follow-up message",
      priority: "low"
    }
  ]);

  const [selectedInquiry, setSelectedInquiry] = useState(null);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-error';
      case 'medium': return 'bg-warning';
      case 'low': return 'bg-muted';
      default: return 'bg-muted';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-IN', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="bg-surface rounded-lg border border-border shadow-property-card">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text-primary">Property Inquiries</h2>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" iconName="Filter" iconPosition="left">
              Filter
            </Button>
            <Button variant="ghost" size="sm" iconName="Download" iconPosition="left">
              Export
            </Button>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="space-y-4">
          {inquiries.map((inquiry) => (
            <div key={inquiry.id} className="border border-border rounded-lg overflow-hidden">
              <div className="p-4 hover:bg-muted transition-smooth cursor-pointer" onClick={() => setSelectedInquiry(selectedInquiry === inquiry.id ? null : inquiry.id)}>
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-lg overflow-hidden">
                      <Image 
                        src={inquiry.propertyImage} 
                        alt={inquiry.propertyTitle}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className={`absolute -top-1 -right-1 w-3 h-3 ${getPriorityColor(inquiry.priority)} rounded-full`}></div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-medium text-text-primary line-clamp-1">{inquiry.propertyTitle}</h3>
                        <p className="text-sm text-text-secondary flex items-center mt-1">
                          <Icon name="MapPin" size={12} className="mr-1" />
                          {inquiry.propertyLocation}
                        </p>
                        <p className="text-sm text-text-secondary flex items-center mt-1">
                          <Icon name="User" size={12} className="mr-1" />
                          {inquiry.ownerName}
                        </p>
                      </div>
                      
                      <div className="text-right ml-4">
                        <span className={`text-sm font-medium ${inquiry.statusColor}`}>
                          {inquiry.status}
                        </span>
                        <p className="text-xs text-text-secondary mt-1">
                          Last: {formatDate(inquiry.lastResponse)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center space-x-4 text-xs text-text-secondary">
                        <span className="flex items-center">
                          <Icon name="Calendar" size={12} className="mr-1" />
                          Inquiry: {formatDate(inquiry.inquiryDate)}
                        </span>
                        <span className="flex items-center">
                          <Icon name="MessageCircle" size={12} className="mr-1" />
                          {inquiry.messages.length} messages
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm" iconName="Phone" />
                        <Button variant="ghost" size="sm" iconName="MessageCircle" />
                        <Button variant="ghost" size="sm" iconName={selectedInquiry === inquiry.id ? "ChevronUp" : "ChevronDown"} />
                      </div>
                    </div>
                    
                    <div className="mt-2 p-2 bg-muted rounded text-xs text-text-secondary">
                      <Icon name="Clock" size={12} className="inline mr-1" />
                      Next: {inquiry.nextAction}
                    </div>
                  </div>
                </div>
              </div>
              
              {selectedInquiry === inquiry.id && (
                <div className="border-t border-border bg-canvas">
                  <div className="p-4">
                    <h4 className="font-medium text-text-primary mb-3">Conversation History</h4>
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {inquiry.messages.map((message) => (
                        <div key={message.id} className={`flex ${message.type === 'sent' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-xs lg:max-w-md px-3 py-2 rounded-lg ${
                            message.type === 'sent' ? 'bg-primary text-primary-foreground' : 'bg-surface border border-border'
                          }`}>
                            <p className="text-sm">{message.message}</p>
                            <p className={`text-xs mt-1 ${
                              message.type === 'sent' ? 'text-primary-foreground opacity-70' : 'text-text-secondary'
                            }`}>
                              {message.sender} • {formatTime(message.timestamp)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-4 flex space-x-2">
                      <div className="flex-1">
                        <div className="flex rounded-lg border border-border overflow-hidden">
                          <input
                            type="text"
                            placeholder="Type your message..."
                            className="flex-1 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                          <Button variant="default" size="sm" iconName="Send" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        
        {inquiries.length === 0 && (
          <div className="text-center py-12">
            <Icon name="MessageCircle" size={48} className="mx-auto text-text-secondary mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No Inquiries Yet</h3>
            <p className="text-text-secondary mb-4">Start contacting property owners to see your inquiries here</p>
            <Button variant="default" iconName="Search" iconPosition="left">
              Browse Properties
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default InquiryTracking;