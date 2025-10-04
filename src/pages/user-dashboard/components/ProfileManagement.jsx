import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ProfileManagement = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({
    firstName: 'Arjun',
    lastName: 'Sharma',
    email: 'arjun.sharma@email.com',
    phone: '+91 98765 43210',
    dateOfBirth: '1990-05-15',
    occupation: 'Software Engineer',
    company: 'Tech Solutions Pvt Ltd',
    annualIncome: '12-15 Lakhs',
    preferredLocation: 'Mumbai',
    budgetRange: '40,000 - 60,000',
    propertyType: 'Apartment',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
  });

  const [verificationStatus, setVerificationStatus] = useState({
    email: true,
    phone: true,
    identity: false,
    income: false,
    address: true
  });

  const [preferences, setPreferences] = useState({
    emailAlerts: true,
    smsAlerts: false,
    pushNotifications: true,
    marketingEmails: false,
    weeklyDigest: true,
    instantAlerts: true,
    profileVisibility: 'public',
    contactPreference: 'email',
    language: 'english',
    currency: 'inr'
  });

  const occupationOptions = [
    { value: 'software-engineer', label: 'Software Engineer' },
    { value: 'doctor', label: 'Doctor' },
    { value: 'teacher', label: 'Teacher' },
    { value: 'business-owner', label: 'Business Owner' },
    { value: 'consultant', label: 'Consultant' },
    { value: 'other', label: 'Other' }
  ];

  const incomeOptions = [
    { value: '3-5', label: '₹3-5 Lakhs' },
    { value: '5-8', label: '₹5-8 Lakhs' },
    { value: '8-12', label: '₹8-12 Lakhs' },
    { value: '12-15', label: '₹12-15 Lakhs' },
    { value: '15-25', label: '₹15-25 Lakhs' },
    { value: '25+', label: '₹25+ Lakhs' }
  ];

  const locationOptions = [
    { value: 'mumbai', label: 'Mumbai' },
    { value: 'delhi', label: 'Delhi' },
    { value: 'bangalore', label: 'Bangalore' },
    { value: 'pune', label: 'Pune' },
    { value: 'hyderabad', label: 'Hyderabad' },
    { value: 'chennai', label: 'Chennai' }
  ];

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePreferenceChange = (field, value) => {
    setPreferences(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const getVerificationColor = (isVerified) => {
    return isVerified ? 'text-success' : 'text-warning';
  };

  const getVerificationIcon = (isVerified) => {
    return isVerified ? 'CheckCircle' : 'AlertCircle';
  };

  const tabs = [
    { id: 'profile', label: 'Profile Info', icon: 'User' },
    { id: 'verification', label: 'Verification', icon: 'Shield' },
    { id: 'preferences', label: 'Preferences', icon: 'Settings' },
    { id: 'privacy', label: 'Privacy', icon: 'Lock' }
  ];

  return (
    <div className="bg-surface rounded-lg border border-border shadow-property-card">
      <div className="p-6 border-b border-border">
        <h2 className="text-lg font-semibold text-text-primary">Profile Management</h2>
      </div>
      
      {/* Tab Navigation */}
      <div className="border-b border-border">
        <nav className="flex space-x-8 px-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-smooth ${
                activeTab === tab.id
                  ? 'border-primary text-primary' :'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name={tab.icon} size={16} />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>
      
      <div className="p-6">
        {/* Profile Info Tab */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            {/* Profile Picture */}
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full overflow-hidden">
                  <Image 
                    src={profileData.avatar} 
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:bg-primary/90 transition-smooth">
                  <Icon name="Camera" size={16} />
                </button>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text-primary">
                  {profileData.firstName} {profileData.lastName}
                </h3>
                <p className="text-text-secondary">{profileData.email}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <Icon name="MapPin" size={14} className="text-text-secondary" />
                  <span className="text-sm text-text-secondary">{profileData.preferredLocation}</span>
                </div>
              </div>
            </div>
            
            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="First Name"
                type="text"
                value={profileData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                required
              />
              <Input
                label="Last Name"
                type="text"
                value={profileData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                required
              />
              <Input
                label="Email Address"
                type="email"
                value={profileData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                required
              />
              <Input
                label="Phone Number"
                type="tel"
                value={profileData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                required
              />
              <Input
                label="Date of Birth"
                type="date"
                value={profileData.dateOfBirth}
                onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
              />
              <Select
                label="Occupation"
                options={occupationOptions}
                value={profileData.occupation}
                onChange={(value) => handleInputChange('occupation', value)}
              />
              <Input
                label="Company"
                type="text"
                value={profileData.company}
                onChange={(e) => handleInputChange('company', e.target.value)}
              />
              <Select
                label="Annual Income"
                options={incomeOptions}
                value={profileData.annualIncome}
                onChange={(value) => handleInputChange('annualIncome', value)}
              />
            </div>
            
            {/* Property Preferences */}
            <div className="border-t border-border pt-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Property Preferences</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select
                  label="Preferred Location"
                  options={locationOptions}
                  value={profileData.preferredLocation}
                  onChange={(value) => handleInputChange('preferredLocation', value)}
                />
                <Input
                  label="Budget Range"
                  type="text"
                  value={profileData.budgetRange}
                  onChange={(e) => handleInputChange('budgetRange', e.target.value)}
                  placeholder="e.g., 40,000 - 60,000"
                />
              </div>
            </div>
            
            <div className="flex justify-end space-x-3">
              <Button variant="outline">Cancel</Button>
              <Button variant="default">Save Changes</Button>
            </div>
          </div>
        )}
        
        {/* Verification Tab */}
        {activeTab === 'verification' && (
          <div className="space-y-6">
            <div className="bg-muted rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Shield" size={20} className="text-primary" />
                <h3 className="font-semibold text-text-primary">Verification Status</h3>
              </div>
              <p className="text-sm text-text-secondary">
                Verify your profile to build trust with property owners and get priority responses.
              </p>
            </div>
            
            <div className="space-y-4">
              {[
                { key: 'email', label: 'Email Address', description: 'Verify your email to receive important updates' },
                { key: 'phone', label: 'Phone Number', description: 'Verify your phone for instant communication' },
                { key: 'identity', label: 'Identity Verification', description: 'Upload government ID for identity verification' },
                { key: 'income', label: 'Income Verification', description: 'Verify income to strengthen rental applications' },
                { key: 'address', label: 'Address Verification', description: 'Verify current address for background check' }
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon 
                      name={getVerificationIcon(verificationStatus[item.key])} 
                      size={20} 
                      className={getVerificationColor(verificationStatus[item.key])}
                    />
                    <div>
                      <h4 className="font-medium text-text-primary">{item.label}</h4>
                      <p className="text-sm text-text-secondary">{item.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {verificationStatus[item.key] ? (
                      <span className="text-sm text-success font-medium">Verified</span>
                    ) : (
                      <Button variant="outline" size="sm">
                        Verify Now
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Preferences Tab */}
        {activeTab === 'preferences' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-4">Notification Preferences</h3>
                <div className="space-y-4">
                  {[
                    { key: 'emailAlerts', label: 'Email Alerts', description: 'Receive property alerts via email' },
                    { key: 'smsAlerts', label: 'SMS Alerts', description: 'Get instant SMS notifications' },
                    { key: 'pushNotifications', label: 'Push Notifications', description: 'Browser push notifications' },
                    { key: 'marketingEmails', label: 'Marketing Emails', description: 'Promotional offers and updates' },
                    { key: 'weeklyDigest', label: 'Weekly Digest', description: 'Weekly summary of activities' },
                    { key: 'instantAlerts', label: 'Instant Alerts', description: 'Real-time property updates' }
                  ].map((pref) => (
                    <div key={pref.key} className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-text-primary">{pref.label}</h4>
                        <p className="text-sm text-text-secondary">{pref.description}</p>
                      </div>
                      <button
                        onClick={() => handlePreferenceChange(pref.key, !preferences[pref.key])}
                        className={`w-10 h-6 rounded-full transition-smooth ${
                          preferences[pref.key] ? 'bg-primary' : 'bg-muted'
                        }`}
                      >
                        <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                          preferences[pref.key] ? 'translate-x-5' : 'translate-x-1'
                        }`}></div>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-4">General Preferences</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">Profile Visibility</label>
                    <Select
                      options={[
                        { value: 'public', label: 'Public - Visible to all users' },
                        { value: 'verified', label: 'Verified Users Only' },
                        { value: 'private', label: 'Private - Hidden from others' }
                      ]}
                      value={preferences.profileVisibility}
                      onChange={(value) => handlePreferenceChange('profileVisibility', value)}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">Contact Preference</label>
                    <Select
                      options={[
                        { value: 'email', label: 'Email' },
                        { value: 'phone', label: 'Phone' },
                        { value: 'both', label: 'Both Email & Phone' }
                      ]}
                      value={preferences.contactPreference}
                      onChange={(value) => handlePreferenceChange('contactPreference', value)}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">Language</label>
                    <Select
                      options={[
                        { value: 'english', label: 'English' },
                        { value: 'hindi', label: 'Hindi' },
                        { value: 'marathi', label: 'Marathi' },
                        { value: 'tamil', label: 'Tamil' }
                      ]}
                      value={preferences.language}
                      onChange={(value) => handlePreferenceChange('language', value)}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">Currency</label>
                    <Select
                      options={[
                        { value: 'inr', label: 'Indian Rupee (₹)' },
                        { value: 'usd', label: 'US Dollar ($)' }
                      ]}
                      value={preferences.currency}
                      onChange={(value) => handlePreferenceChange('currency', value)}
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3">
              <Button variant="outline">Reset to Default</Button>
              <Button variant="default">Save Preferences</Button>
            </div>
          </div>
        )}
        
        {/* Privacy Tab */}
        {activeTab === 'privacy' && (
          <div className="space-y-6">
            <div className="bg-muted rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Lock" size={20} className="text-primary" />
                <h3 className="font-semibold text-text-primary">Privacy & Security</h3>
              </div>
              <p className="text-sm text-text-secondary">
                Manage your privacy settings and control how your information is shared.
              </p>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-4">Account Security</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div>
                      <h4 className="font-medium text-text-primary">Change Password</h4>
                      <p className="text-sm text-text-secondary">Update your account password</p>
                    </div>
                    <Button variant="outline" size="sm">Change</Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div>
                      <h4 className="font-medium text-text-primary">Two-Factor Authentication</h4>
                      <p className="text-sm text-text-secondary">Add an extra layer of security</p>
                    </div>
                    <Button variant="outline" size="sm">Enable</Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div>
                      <h4 className="font-medium text-text-primary">Login Sessions</h4>
                      <p className="text-sm text-text-secondary">Manage active login sessions</p>
                    </div>
                    <Button variant="outline" size="sm">Manage</Button>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-4">Data & Privacy</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div>
                      <h4 className="font-medium text-text-primary">Download My Data</h4>
                      <p className="text-sm text-text-secondary">Get a copy of your personal data</p>
                    </div>
                    <Button variant="outline" size="sm">Download</Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div>
                      <h4 className="font-medium text-text-primary">Data Sharing</h4>
                      <p className="text-sm text-text-secondary">Control how your data is shared</p>
                    </div>
                    <Button variant="outline" size="sm">Manage</Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg border-error">
                    <div>
                      <h4 className="font-medium text-error">Delete Account</h4>
                      <p className="text-sm text-text-secondary">Permanently delete your account and data</p>
                    </div>
                    <Button variant="destructive" size="sm">Delete</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileManagement;