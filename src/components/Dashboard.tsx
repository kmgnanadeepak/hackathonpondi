import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  User,
  Upload,
  Camera,
  MapPin,
  CloudRain,
  Thermometer,
  Eye,
  Store,
  Leaf,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import axios from "axios";

interface DashboardProps {
  userType: "farmer" | "merchant";
  onProfileClick: () => void;
  onImageUpload: (file: File) => void;
}

const WEATHER_API_KEY = "3f642e58e3db96006e43164889bc9c04"; // OpenWeatherMap

const Dashboard = ({ userType, onProfileClick, onImageUpload }: DashboardProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Weather state
  const [weatherData, setWeatherData] = useState<{
    temperature: number;
    humidity: number;
    rainfall: number;
    condition: string;
  } | null>(null);
  const [loadingWeather, setLoadingWeather] = useState(true);
  const [weatherError, setWeatherError] = useState("");

  // Shops state
  const [shops, setShops] = useState<{ name: string; address: string }[]>([]);
  const [loadingShops, setLoadingShops] = useState(false);

  // Get weather on load
  useEffect(() => {
    if (!navigator.geolocation) {
      setWeatherError("Geolocation is not supported by this browser.");
      setLoadingWeather(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${WEATHER_API_KEY}`
          );

          const data = response.data;

          setWeatherData({
            temperature: data.main.temp,
            humidity: data.main.humidity,
            rainfall: data.rain?.["1h"] || 0,
            condition: data.weather[0].description,
          });
        } catch (error) {
          console.error(error);
          setWeatherError("Failed to fetch weather data.");
        } finally {
          setLoadingWeather(false);
        }
      },
      (error) => {
        console.error(error);
        setWeatherError("Permission denied for location access.");
        setLoadingWeather(false);
      }
    );
  }, []);

  // ✅ Fetch nearby shops (frontend → backend → Google Places)
  const fetchNearbyShops = () => {
    if (!navigator.geolocation) {
      toast({
        title: "Error",
        description: "Geolocation not supported.",
        variant: "destructive",
      });
      return;
    }

    setLoadingShops(true);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        try {
          const res = await axios.get(
            `http://localhost:5000/api/nearby-shops?lat=${latitude}&lng=${longitude}`
          );

          if (res.data.shops && res.data.shops.length > 0) {
            setShops(res.data.shops);
          } else {
            toast({
              title: "No Shops Found",
              description: "Couldn’t find nearby agricultural shops.",
            });
          }
        } catch (error) {
          console.error(error);
          toast({
            title: "API Error",
            description: "Failed to fetch shops.",
            variant: "destructive",
          });
        } finally {
          setLoadingShops(false);
        }
      },
      () => {
        toast({
          title: "Location Error",
          description: "Unable to fetch your location.",
          variant: "destructive",
        });
        setLoadingShops(false);
      }
    );
  };

  // File handling
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      toast({
        title: "Image selected",
        description: "Click 'Analyze Disease' to proceed with detection.",
      });
    }
  };

  const handleSubmit = () => {
    if (selectedFile) {
      onImageUpload(selectedFile);
    } else {
      toast({
        title: "No image selected",
        description: "Please select an image first.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent via-background to-secondary">
      {/* Header */}
      <header className="bg-card border-b shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Weather Info */}
            <div className="flex items-center space-x-6">
              {loadingWeather ? (
                <span>Loading weather...</span>
              ) : weatherError ? (
                <span className="text-red-500">{weatherError}</span>
              ) : weatherData ? (
                <>
                  <div className="flex items-center space-x-2 text-primary">
                    <Thermometer className="w-5 h-5" />
                    <span className="font-medium">{weatherData.temperature}°C</span>
                  </div>
                  <div className="flex items-center space-x-2 text-primary">
                    <CloudRain className="w-5 h-5" />
                    <span className="font-medium">{weatherData.rainfall}%</span>
                  </div>
                  <div className="hidden sm:flex items-center space-x-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{weatherData.condition}</span>
                  </div>
                </>
              ) : null}
            </div>

            {/* User Profile */}
            <Button
              variant="ghost"
              onClick={onProfileClick}
              className="flex items-center space-x-2 hover:bg-accent"
            >
              <Avatar className="w-8 h-8">
                <AvatarImage src="" />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  <User className="w-4 h-4" />
                </AvatarFallback>
              </Avatar>
              <span className="hidden sm:inline font-medium">Profile</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">
              Welcome back, {userType === "farmer" ? "Farmer" : "Merchant"}!
            </h1>
            <p className="text-muted-foreground">
              {userType === "farmer"
                ? "Upload crop images for disease detection and get expert guidance"
                : "Manage your agricultural business and connect with farmers"}
            </p>
          </div>

          <div className="grid gap-6">
            {/* Disease Detection */}
            <Card className="shadow-lg border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Leaf className="w-6 h-6" />
                  Crop Disease Detection
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-lg p-8 hover:border-primary/50 transition-colors">
                  <Camera className="w-12 h-12 text-muted-foreground mb-4" />
                  <div className="text-center">
                    <p className="text-lg font-medium mb-2">Upload Crop Image</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      Take a clear photo of the affected crop or plant
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <label>
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={handleFileSelect}
                          className="hidden"
                        />
                        <Button variant="outline" asChild>
                          <span className="cursor-pointer">
                            <Upload className="w-4 h-4 mr-2" />
                            Choose Image
                          </span>
                        </Button>
                      </label>
                      {selectedFile && (
                        <Button
                          onClick={handleSubmit}
                          className="bg-primary hover:bg-primary-dark"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Analyze Disease
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                {selectedFile && (
                  <div className="text-center p-4 bg-accent rounded-lg">
                    <p className="text-sm font-medium">Selected: {selectedFile.name}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Nearby Shops */}
            <Card className="shadow-lg border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Store className="w-6 h-6" />
                  Find Agricultural Supplies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Discover nearby agricultural shops, suppliers, and service providers.
                </p>
                <Button
                  onClick={fetchNearbyShops}
                  disabled={loadingShops}
                  className="w-full sm:w-auto bg-primary hover:bg-primary-dark"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  {loadingShops ? "Searching..." : "Find Nearby Shops"}
                </Button>

                {shops.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {shops.map((shop, idx) => (
                      <li key={idx} className="p-2 border rounded-md">
                        <p className="font-medium">{shop.name}</p>
                        <p className="text-sm text-muted-foreground">{shop.address}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
