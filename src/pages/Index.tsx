import { useState } from "react";
import LandingPage from "@/components/LandingPage";
import AuthTypeSelection from "@/components/AuthTypeSelection";
import MobileNumberInput from "@/components/MobileNumberInput";
import OTPVerification from "@/components/OTPVerification";
import LanguageSelection from "@/components/LanguageSelection";
import Dashboard from "@/components/Dashboard";
import Profile from "@/components/Profile";
import DiseasePrediction from "@/components/DiseasePrediction";
import NearbyShops from "@/components/NearbyShops";

type AppState = 'landing' | 'authType' | 'mobile' | 'otp' | 'language' | 'dashboard' | 'profile' | 'disease' | 'shops';
type UserType = 'farmer' | 'merchant' | null;
type AuthType = 'signin' | 'signup' | null;

const Index = () => {
  const [currentState, setCurrentState] = useState<AppState>('landing');
  const [userType, setUserType] = useState<UserType>(null);
  const [authType, setAuthType] = useState<AuthType>(null);
  const [mobile, setMobile] = useState<string>('');
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const handleUserTypeSelect = (type: 'farmer' | 'merchant') => {
    setUserType(type);
    setCurrentState('authType');
  };

  const handleAuthTypeSelect = (type: 'signin' | 'signup') => {
    setAuthType(type);
    setCurrentState('mobile');
  };

  const handleMobileSubmit = (mobileNumber: string) => {
    setMobile(mobileNumber);
    setCurrentState('otp');
    // Here you would integrate with Firebase to send OTP
    console.log('Sending OTP to:', mobileNumber);
  };

  const handleOTPVerify = (otp: string) => {
    // Here you would integrate with Firebase to verify OTP
    console.log('Verifying OTP:', otp);
    setCurrentState('language');
  };

  const handleResendOTP = () => {
    // Here you would integrate with Firebase to resend OTP
    console.log('Resending OTP to:', mobile);
  };

  const handleLanguageSelect = (language: string) => {
    console.log('Selected language:', language);
    setCurrentState('dashboard');
  };

  const handleImageUpload = (file: File) => {
    setSelectedImage(file);
    setCurrentState('disease');
  };

  const renderCurrentScreen = () => {
    switch (currentState) {
      case 'landing':
        return <LandingPage onUserTypeSelect={handleUserTypeSelect} />;
      
      case 'authType':
        return (
          <AuthTypeSelection
            userType={userType!}
            onBack={() => setCurrentState('landing')}
            onAuthTypeSelect={handleAuthTypeSelect}
          />
        );

      case 'mobile':
        return (
          <MobileNumberInput
            userType={userType!}
            authType={authType!}
            onBack={() => setCurrentState('authType')}
            onMobileSubmit={handleMobileSubmit}
          />
        );

      case 'otp':
        return (
          <OTPVerification
            userType={userType!}
            authType={authType!}
            mobile={mobile}
            onBack={() => setCurrentState('mobile')}
            onOTPVerify={handleOTPVerify}
            onResendOTP={handleResendOTP}
          />
        );
      
      case 'language':
        return (
          <LanguageSelection
            isOpen={true}
            onSelect={handleLanguageSelect}
          />
        );
      
      case 'dashboard':
        return (
          <Dashboard
            userType={userType!}
            onProfileClick={() => setCurrentState('profile')}
            onImageUpload={handleImageUpload}
            onNearbyShops={() => setCurrentState('shops')}
          />
        );
      
      case 'profile':
        return (
          <Profile
            userType={userType!}
            onBack={() => setCurrentState('dashboard')}
          />
        );
      
      case 'disease':
        return selectedImage ? (
          <DiseasePrediction
            image={selectedImage}
            onBack={() => setCurrentState('dashboard')}
            onNearbyShops={() => setCurrentState('shops')}
          />
        ) : (
          <Dashboard
            userType={userType!}
            onProfileClick={() => setCurrentState('profile')}
            onImageUpload={handleImageUpload}
            onNearbyShops={() => setCurrentState('shops')}
          />
        );
      
      case 'shops':
        return (
          <NearbyShops
            onBack={() => setCurrentState('dashboard')}
          />
        );
      
      default:
        return <LandingPage onUserTypeSelect={handleUserTypeSelect} />;
    }
  };

  return renderCurrentScreen();
};

export default Index;
