import React, { useState } from 'react';
import SplashScreen from './components/SplashScreen';
import OnboardingFlow from './components/OnboardingFlow';
import MainApp from './components/MainApp';

export type User = {
  id: string;
  name: string;
  email: string;
  skills: string[];
  tagline: string;
  experienceLevel: string;
  avatar: string;
  location: {
    lat: number;
    lng: number;
    city: string;
  };
};

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  if (showSplash) {
    return <SplashScreen onContinue={() => setShowSplash(false)} />;
  }

  if (!user) {
    return <OnboardingFlow onComplete={setUser} />;
  }

  return <MainApp user={user} />;
}

export default App;