import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, UserPlus, LogIn } from "lucide-react";

interface AuthTypeSelectionProps {
  userType: 'farmer' | 'merchant';
  onBack: () => void;
  onAuthTypeSelect: (type: 'signin' | 'signup') => void;
}

const AuthTypeSelection = ({ userType, onBack, onAuthTypeSelect }: AuthTypeSelectionProps) => {
  const title = userType === 'farmer' ? 'Farmer Authentication' : 'Merchant Authentication';
  const description = userType === 'farmer' 
    ? 'Choose how you want to access your farming dashboard' 
    : 'Choose how you want to access your merchant portal';

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent via-background to-secondary flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-6 text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        <Card className="shadow-lg border-2">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-primary">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button 
              onClick={() => onAuthTypeSelect('signin')}
              className="w-full h-14 text-lg bg-primary hover:bg-primary/90"
            >
              <LogIn className="w-5 h-5 mr-3" />
              Sign In
            </Button>
            
            <Button 
              onClick={() => onAuthTypeSelect('signup')}
              variant="outline"
              className="w-full h-14 text-lg border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <UserPlus className="w-5 h-5 mr-3" />
              Sign Up
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AuthTypeSelection;