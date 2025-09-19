import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Download, MapPin, Beaker, BookOpen, Store } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

interface DiseasePredictionProps {
  image: File;
  onBack: () => void;
  onNearbyShops: () => void;
}

const DiseasePrediction = ({ image, onBack, onNearbyShops }: DiseasePredictionProps) => {
  const [landAcres, setLandAcres] = useState<string>('');
  const [showTreatment, setShowTreatment] = useState(false);
  
  // Mock disease prediction result
  const predictionResult = {
    disease: "Late Blight",
    confidence: 92,
    treatments: [
      { name: "Copper-based fungicide", quantity: "2kg per acre", cost: 450 },
      { name: "Organic neem spray", quantity: "1L per acre", cost: 250 }
    ],
    guidance: {
      application: "Apply during early morning or evening hours when temperature is below 30°C",
      frequency: "Spray every 7-10 days depending on weather conditions",
      dosage: "Mix 2-3ml per liter of water for copper fungicide"
    }
  };

  const calculateCosts = () => {
    if (!landAcres) {
      toast({
        title: "Enter land area",
        description: "Please enter your land area in acres to calculate costs.",
        variant: "destructive"
      });
      return;
    }

    const acres = parseFloat(landAcres);
    const totalCost = predictionResult.treatments.reduce((sum, treatment) => 
      sum + (treatment.cost * acres), 0
    );

    const expectedYield = acres * 2500; // kg per acre
    const marketPrice = 25; // per kg
    const expectedRevenue = expectedYield * marketPrice;
    const profit = expectedRevenue - totalCost;

    setShowTreatment(true);
    toast({
      title: "Cost calculated successfully",
      description: `Total treatment cost: ₹${totalCost.toLocaleString()}`
    });
  };

  const downloadPrescription = () => {
    toast({
      title: "Prescription Downloaded",
      description: "Your treatment prescription has been downloaded as PDF."
    });
  };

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

        <div className="grid gap-6">
          {/* Disease Detection Result */}
          <Card className="shadow-lg border-2">
            <CardHeader>
              <CardTitle className="text-primary">Disease Detection Result</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <img 
                    src={URL.createObjectURL(image)}
                    alt="Uploaded crop"
                    className="w-full h-48 object-cover rounded-lg border-2"
                  />
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <h3 className="text-lg font-semibold text-destructive mb-2">
                      Detected Disease: {predictionResult.disease}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Confidence: {predictionResult.confidence}%
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    This disease typically affects potato and tomato plants, causing dark spots on leaves 
                    and stems. Early intervention is crucial for crop protection.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button 
              onClick={() => setShowTreatment(!showTreatment)}
              className="h-auto p-6 flex-col bg-primary hover:bg-primary-dark"
            >
              <Beaker className="w-8 h-8 mb-2" />
              <span className="text-sm font-medium">Treatment & Calculation</span>
            </Button>

            <Button 
              variant="outline" 
              className="h-auto p-6 flex-col border-2 hover:border-primary hover:bg-accent"
            >
              <BookOpen className="w-8 h-8 mb-2 text-primary" />
              <span className="text-sm font-medium">Apply Guidance</span>
            </Button>

            <Button 
              variant="outline"
              onClick={onNearbyShops}
              className="h-auto p-6 flex-col border-2 hover:border-primary hover:bg-accent"
            >
              <Store className="w-8 h-8 mb-2 text-primary" />
              <span className="text-sm font-medium">Nearby Shops</span>
            </Button>

            <Button 
              variant="outline"
              onClick={downloadPrescription}
              className="h-auto p-6 flex-col border-2 hover:border-primary hover:bg-accent"
            >
              <Download className="w-8 h-8 mb-2 text-primary" />
              <span className="text-sm font-medium">Download Prescription</span>
            </Button>
          </div>

          {/* Treatment Calculation */}
          {showTreatment && (
            <Card className="shadow-lg border-2">
              <CardHeader>
                <CardTitle className="text-primary">Treatment Cost Calculation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="acres">Land Area (acres)</Label>
                      <Input
                        id="acres"
                        type="number"
                        placeholder="Enter your land area"
                        value={landAcres}
                        onChange={(e) => setLandAcres(e.target.value)}
                      />
                    </div>
                    <Button onClick={calculateCosts} className="w-full bg-primary hover:bg-primary-dark">
                      Calculate Treatment Cost
                    </Button>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold text-primary">Recommended Treatments</h4>
                    {predictionResult.treatments.map((treatment, index) => (
                      <div key={index} className="p-3 bg-accent rounded-lg">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium">{treatment.name}</p>
                            <p className="text-sm text-muted-foreground">{treatment.quantity}</p>
                          </div>
                          <p className="font-semibold">₹{treatment.cost}/acre</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {landAcres && (
                  <div className="mt-6 p-4 bg-success/10 border border-success/20 rounded-lg">
                    <h4 className="font-semibold text-success mb-2">Cost Summary</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Total Cost</p>
                        <p className="font-semibold">₹{(parseFloat(landAcres) * 700).toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Expected Yield</p>
                        <p className="font-semibold">{(parseFloat(landAcres) * 2500).toLocaleString()} kg</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Revenue</p>
                        <p className="font-semibold">₹{(parseFloat(landAcres) * 62500).toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Net Profit</p>
                        <p className="font-semibold text-success">₹{((parseFloat(landAcres) * 62500) - (parseFloat(landAcres) * 700)).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Application Guidance */}
          <Card className="shadow-lg border-2">
            <CardHeader>
              <CardTitle className="text-primary">Application Guidance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                <div className="p-4 bg-accent rounded-lg">
                  <h4 className="font-medium mb-2">Application Method</h4>
                  <p className="text-sm text-muted-foreground">
                    {predictionResult.guidance.application}
                  </p>
                </div>
                <div className="p-4 bg-accent rounded-lg">
                  <h4 className="font-medium mb-2">Frequency</h4>
                  <p className="text-sm text-muted-foreground">
                    {predictionResult.guidance.frequency}
                  </p>
                </div>
                <div className="p-4 bg-accent rounded-lg">
                  <h4 className="font-medium mb-2">Dosage Instructions</h4>
                  <p className="text-sm text-muted-foreground">
                    {predictionResult.guidance.dosage}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DiseasePrediction;