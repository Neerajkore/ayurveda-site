import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { LandingPage } from './components/landing-page';
import { RegistrationFlow } from './components/registration-flow';
import { PatientDashboard } from './components/patient-dashboard';
import { DoctorDashboard } from './components/doctor-dashboard';
import { AdminPanel } from './components/admin-panel';
import { projectId, publicAnonKey } from './utils/supabase/info';

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

interface User {
  id: string;
  email: string;
  user_metadata: {
    name: string;
    role: string;
  };
}

interface UserProfile {
  userId: string;
  role: string;
  name: string;
  createdAt: string;
  [key: string]: any;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState<'landing' | 'register' | 'dashboard'>('landing');

  useEffect(() => {
    checkUser();
  }, []);

  async function checkUser() {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUser(session.user as User);
        await fetchUserProfile(session.user.id, session.access_token);
        setCurrentView('dashboard');
      }
    } catch (error) {
      console.error('Error checking user session:', error);
    } finally {
      setLoading(false);
    }
  }

  async function fetchUserProfile(userId: string, accessToken: string) {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-b5e4c45b/profile`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setUserProfile(data.profile);
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
    }
  }

  async function handleSignIn(email: string, password: string) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;

      if (data.user && data.session) {
        setUser(data.user as User);
        await fetchUserProfile(data.user.id, data.session.access_token);
        setCurrentView('dashboard');
      }
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    }
  }

  async function handleSignOut() {
    try {
      await supabase.auth.signOut();
      setUser(null);
      setUserProfile(null);
      setCurrentView('landing');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  }

  function handleRegisterClick() {
    setCurrentView('register');
  }

  function handleRegistrationComplete(user: User, profile: UserProfile) {
    setUser(user);
    setUserProfile(profile);
    setCurrentView('dashboard');
  }

  function handleBackToLanding() {
    setCurrentView('landing');
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (currentView === 'register') {
    return (
      <RegistrationFlow 
        onComplete={handleRegistrationComplete}
        onBack={handleBackToLanding}
      />
    );
  }

  if (currentView === 'dashboard' && user && userProfile) {
    const role = userProfile.role || user.user_metadata?.role || 'patient';
    
    switch (role) {
      case 'doctor':
        return <DoctorDashboard user={user} profile={userProfile} onSignOut={handleSignOut} />;
      case 'admin':
        return <AdminPanel user={user} profile={userProfile} onSignOut={handleSignOut} />;
      default:
        return <PatientDashboard user={user} profile={userProfile} onSignOut={handleSignOut} />;
    }
  }

  return (
    <LandingPage 
      onSignIn={handleSignIn}
      onRegisterClick={handleRegisterClick}
    />
  );
}