import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft } from "lucide-react";
import firebase from "firebase/compat/app";
import "firebase/compat/auth";

interface LoginFormProps {
  userType: 'farmer' | 'merchant';
  onBack: () => void;
  onLogin: (uid: string) => void;
}

// Firebase config (replace with your own)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const LoginForm = ({ userType, onBack, onLogin }: LoginFormProps) => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmationResult, setConfirmationResult] = useState<firebase.auth.ConfirmationResult | null>(null);

  // Initialize Recaptcha once
  useEffect(() => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container', {
        size: 'invisible',
      });
      window.recaptchaVerifier.render(); // Render it
    }
  }, []);

  const sendOtp = async () => {
    try {
      let phoneNumber = phone.trim();
      if (!phoneNumber.startsWith("+")) {
        phoneNumber = "+91" + phoneNumber;
      }

      // Use one-time recaptchaVerifier
      const result = await firebase.auth().signInWithPhoneNumber(phoneNumber, window.recaptchaVerifier);
      setConfirmationResult(result);
      alert("OTP sent to " + phoneNumber);
    } catch (error: any) {
      console.error("OTP send error:", error);
      alert("Error sending OTP: " + error.message);
    }
  };

  const verifyOtp = async () => {
    if (!confirmationResult) {
      alert("Please request OTP first");
      return;
    }
    try {
      const result = await confirmationResult.confirm(otp);
      const user = result.user;
      const idToken = await user?.getIdToken();

      // Send ID token to backend
      const response = await fetch("http://127.0.0.1:8000/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id_token: idToken, role: userType })
      });

      const data = await response.json();
      if (data.uid) {
        onLogin(data.uid);
      } else {
        alert("OTP verification failed on backend");
      }
    } catch (error: any) {
      console.error("OTP verify error:", error);
      alert("OTP verification failed: " + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent via-background to-secondary flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Button variant="ghost" onClick={onBack} className="mb-6 text-muted-foreground hover:text-primary">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        <Card className="shadow-lg border-2">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-primary">
              {userType === 'farmer' ? 'Farmer Login' : 'Merchant Login'}
            </CardTitle>
            <CardDescription>
              {userType === 'farmer' ? 'Access your farming dashboard and tools' : 'Manage your agricultural business'}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">
              {/* Phone Input */}
              <div className="space-y-2">
                <Label htmlFor="phone">Mobile Number</Label>
                <Input
                  id="phone"
                  type="text"
                  placeholder="Enter mobile number with or without +91"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <Button onClick={sendOtp} className="w-full bg-primary hover:bg-primary-dark">
                Send OTP
              </Button>

              {/* OTP Input */}
              {confirmationResult && (
                <>
                  <div className="space-y-2 mt-4">
                    <Label htmlFor="otp">Enter OTP</Label>
                    <Input
                      id="otp"
                      type="text"
                      placeholder="Enter OTP"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                    />
                  </div>

                  <Button onClick={verifyOtp} className="w-full bg-primary hover:bg-primary-dark mt-2">
                    Verify OTP & Sign In
                  </Button>
                </>
              )}

              {/* Invisible reCAPTCHA */}
              <div id="recaptcha-container"></div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LoginForm;
