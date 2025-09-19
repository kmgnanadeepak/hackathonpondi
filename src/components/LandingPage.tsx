import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wheat, Store } from "lucide-react";
import heroImage from "@/assets/hero-farming.jpg";

interface LandingPageProps {
  onUserTypeSelect: (type: 'farmer' | 'merchant') => void;
}

const LandingPage = ({ onUserTypeSelect }: LandingPageProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-accent via-background to-secondary">
      {/* Hero Section */}
      <div 
        className="relative h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Agri - AI
          </h1><br />
          <p className="text-4xl md:text-3xl mb-8 max-w-3xl mx-auto leading-relaxed">
           Welcome to AgriAI. <br />
           Empowering Agriculture with Smart AI Solutions . Let's grow smarter - together.</p>
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-white rounded-full mx-auto flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Login Options Section */}
      <div className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary mb-8">Choose Your Portal</h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <Card 
              className="cursor-pointer hover:shadow-xl transition-all duration-500 hover:scale-105 border-2 hover:border-primary group"
              onClick={() => onUserTypeSelect('farmer')}
            >
              <CardHeader className="pb-4">
                <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Wheat className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-2xl text-primary">Farmer Portal</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-muted-foreground mb-6">
                  Access crop management, disease detection, and farming guidance tools to maximize your harvest.
                </p>
                <Button className="w-full bg-primary hover:bg-primary-dark text-lg py-6">
                  Continue as Farmer
                </Button>
              </CardContent>
            </Card>

            <Card 
              className="cursor-pointer hover:shadow-xl transition-all duration-500 hover:scale-105 border-2 hover:border-primary group"
              onClick={() => onUserTypeSelect('merchant')}
            >
              <CardHeader className="pb-4">
                <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Store className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-2xl text-primary">Merchant Portal</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-muted-foreground mb-6">
                  Manage inventory, connect with farmers, and grow your agricultural business network.
                </p>
                <Button className="w-full bg-primary hover:bg-primary-dark text-lg py-6">
                  Continue as Merchant
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-4">
              Trusted by thousands of farmers and merchants across the region
            </p>
            <div className="flex justify-center items-center space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                Disease Detection
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                Expert Guidance
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                Market Access
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;