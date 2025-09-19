import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, MapPin, Phone, Clock, Star, Search } from "lucide-react";
import { useState } from "react";

interface NearbyShopsProps {
  onBack: () => void;
}

const NearbyShops = ({ onBack }: NearbyShopsProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Mock shop data
  const shops = [
    {
      id: 1,
      name: "Green Valley Agro Store",
      type: "Seeds & Fertilizers",
      address: "123 Farm Road, Agricultural District",
      distance: "2.3 km",
      rating: 4.5,
      phone: "+91 98765 43210",
      hours: "8:00 AM - 8:00 PM",
      specialties: ["Organic Seeds", "Bio-fertilizers", "Crop Protection"]
    },
    {
      id: 2,
      name: "Modern Farm Equipment Co.",
      type: "Farm Equipment",
      address: "456 Industrial Area, Sector 12",
      distance: "3.7 km",
      rating: 4.2,
      phone: "+91 98765 43211",
      hours: "9:00 AM - 7:00 PM",
      specialties: ["Tractors", "Irrigation Systems", "Harvesting Equipment"]
    },
    {
      id: 3,
      name: "Crop Care Solutions",
      type: "Pesticides & Chemicals",
      address: "789 Market Street, Central Plaza",
      distance: "1.8 km",
      rating: 4.7,
      phone: "+91 98765 43212",
      hours: "7:00 AM - 9:00 PM",
      specialties: ["Fungicides", "Insecticides", "Plant Growth Regulators"]
    },
    {
      id: 4,
      name: "Nature's Choice Organic",
      type: "Organic Products",
      address: "321 Eco Park, Green Zone",
      distance: "4.2 km",
      rating: 4.8,
      phone: "+91 98765 43213",
      hours: "8:00 AM - 6:00 PM",
      specialties: ["Organic Fertilizers", "Natural Pesticides", "Compost"]
    },
    {
      id: 5,
      name: "Farmer's Best Supply",
      type: "General Agricultural Store",
      address: "654 Village Center, Main Road",
      distance: "5.1 km",
      rating: 4.3,
      phone: "+91 98765 43214",
      hours: "6:00 AM - 10:00 PM",
      specialties: ["Seeds", "Tools", "Animal Feed", "General Supplies"]
    }
  ];

  const filteredShops = shops.filter(shop =>
    shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    shop.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    shop.specialties.some(specialty => 
      specialty.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent via-background to-secondary p-4">
      <div className="max-w-4xl mx-auto">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-6 text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary mb-4">Nearby Agricultural Shops</h1>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search shops, products, or services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="grid gap-6">
          {filteredShops.map((shop) => (
            <Card key={shop.id} className="shadow-lg border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl text-primary mb-2">{shop.name}</CardTitle>
                    <p className="text-muted-foreground">{shop.type}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{shop.rating}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{shop.distance}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                      <p className="text-sm">{shop.address}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                      <p className="text-sm">{shop.phone}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                      <p className="text-sm">{shop.hours}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2 text-primary">Specialties</h4>
                    <div className="flex flex-wrap gap-2">
                      {shop.specialties.map((specialty, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-3 pt-4">
                  <Button 
                    size="sm" 
                    className="bg-primary hover:bg-primary-dark"
                    onClick={() => window.open(`tel:${shop.phone}`, '_self')}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(shop.address)}`, '_blank')}
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    Get Directions
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          {filteredShops.length === 0 && (
            <Card className="shadow-lg border-2 text-center py-12">
              <CardContent>
                <p className="text-muted-foreground">
                  No shops found matching your search criteria.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default NearbyShops;