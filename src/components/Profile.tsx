import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, User, MapPin, Phone, Globe, Wheat, Save } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface ProfileProps {
  userType: 'farmer' | 'merchant';
  onBack: () => void;
}

const Profile = ({ userType, onBack }: ProfileProps) => {
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    landAcres: userType === 'farmer' ? '' : undefined,
    currentCrops: userType === 'farmer' ? '' : undefined,
    businessName: userType === 'merchant' ? '' : undefined,
    businessType: userType === 'merchant' ? '' : undefined,
    language: 'en'
  });

  const handleSave = () => {
    toast({
      title: "Profile Updated",
      description: "Your profile information has been saved successfully."
    });
  };

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'Hindi' },
    { code: 'mr', name: 'Marathi' },
    { code: 'gu', name: 'Gujarati' },
    { code: 'ta', name: 'Tamil' },
    { code: 'te', name: 'Telugu' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent via-background to-secondary p-4">
      <div className="max-w-2xl mx-auto">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-6 text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <Card className="shadow-lg border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <User className="w-6 h-6" />
              {userType === 'farmer' ? 'Farmer Profile' : 'Merchant Profile'}
            </CardTitle>
            <CardDescription>
              Manage your personal and {userType === 'farmer' ? 'farming' : 'business'} information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-primary">Personal Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={profileData.name}
                    onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 text-sm text-muted-foreground bg-muted border border-r-0 border-input rounded-l-md">
                      <Phone className="w-4 h-4" />
                    </span>
                    <Input
                      id="phone"
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="Enter phone number"
                      className="rounded-l-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="language">Preferred Language</Label>
                  <Select
                    value={profileData.language}
                    onValueChange={(value) => setProfileData(prev => ({ ...prev, language: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map((lang) => (
                        <SelectItem key={lang.code} value={lang.code}>
                          <div className="flex items-center gap-2">
                            <Globe className="w-4 h-4" />
                            {lang.name}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={profileData.address}
                  onChange={(e) => setProfileData(prev => ({ ...prev, address: e.target.value }))}
                  placeholder="Enter your complete address"
                  rows={3}
                />
              </div>
            </div>

            {/* Farmer-specific fields */}
            {userType === 'farmer' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-primary flex items-center gap-2">
                  <Wheat className="w-5 h-5" />
                  Farming Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="landAcres">Land Area (in acres)</Label>
                    <Input
                      id="landAcres"
                      type="number"
                      value={profileData.landAcres}
                      onChange={(e) => setProfileData(prev => ({ ...prev, landAcres: e.target.value }))}
                      placeholder="Enter land area"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="currentCrops">Current Crops</Label>
                    <Input
                      id="currentCrops"
                      value={profileData.currentCrops}
                      onChange={(e) => setProfileData(prev => ({ ...prev, currentCrops: e.target.value }))}
                      placeholder="e.g., Wheat, Rice, Cotton"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Merchant-specific fields */}
            {userType === 'merchant' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-primary">Business Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="businessName">Business Name</Label>
                    <Input
                      id="businessName"
                      value={profileData.businessName}
                      onChange={(e) => setProfileData(prev => ({ ...prev, businessName: e.target.value }))}
                      placeholder="Enter business name"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="businessType">Business Type</Label>
                    <Select
                      value={profileData.businessType}
                      onValueChange={(value) => setProfileData(prev => ({ ...prev, businessType: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select business type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="seeds">Seeds & Fertilizers</SelectItem>
                        <SelectItem value="equipment">Farm Equipment</SelectItem>
                        <SelectItem value="pesticides">Pesticides & Chemicals</SelectItem>
                        <SelectItem value="general">General Agricultural Store</SelectItem>
                        <SelectItem value="organic">Organic Products</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            <Button onClick={handleSave} className="w-full bg-primary hover:bg-primary-dark">
              <Save className="w-4 h-4 mr-2" />
              Save Profile
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;