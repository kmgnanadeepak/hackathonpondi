import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Phone } from "lucide-react";

interface MobileNumberInputProps {
  userType: 'farmer' | 'merchant';
  authType: 'signin' | 'signup';
  onBack: () => void;
  onMobileSubmit: (mobile: string) => void;
}

const MobileNumberInput = ({ userType, authType, onBack, onMobileSubmit }: MobileNumberInputProps) => {
  const [mobile, setMobile] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mobile.length !== 10) return;
    
    setIsLoading(true);
    // Simulate API call delay
    setTimeout(() => {
      onMobileSubmit(mobile);
      setIsLoading(false);
    }, 1500);
  };

  const title = authType === 'signin' ? 'Sign In' : 'Sign Up';
  const description = authType === 'signin' 
    ? 'Enter your mobile number to receive OTP' 
    : 'Enter your mobile number to create account';

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent via-background to-secondary flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-6 text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <Card className="shadow-lg border-2">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-primary">
              {userType === 'farmer' ? 'Farmer' : 'Merchant'} {title}
            </CardTitle>
            <CardDescription>{description}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    id="mobile"
                    type="tel"
                    placeholder="Enter 10-digit mobile number"
                    value={mobile}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '');
                      if (value.length <= 10) {
                        setMobile(value);
                      }
                    }}
                    className="pl-10"
                    required
                  />
                </div>
                {mobile.length > 0 && mobile.length !== 10 && (
                  <p className="text-sm text-destructive">Please enter a valid 10-digit mobile number</p>
                )}
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary/90"
                disabled={mobile.length !== 10 || isLoading}
              >
                {isLoading ? 'Sending OTP...' : 'Send OTP'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MobileNumberInput;