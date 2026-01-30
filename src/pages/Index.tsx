import { useState, useEffect } from 'react';
import { Temple, Seva, Freelancer, Event } from '@/types/temple';
import { Header } from '@/components/Header';
import { BottomNav } from '@/components/BottomNav';
import { HomeScreen } from '@/components/HomeScreen';
import { ExploreScreen } from '@/components/ExploreScreen';
import { TempleDetailTabs } from '@/components/TempleDetailTabs';
import { BookingFlow } from '@/components/BookingFlow';
import { BookingsScreen } from '@/components/BookingsScreen';
import { RewardsScreen } from '@/components/RewardsScreen';
import { ProfileScreen } from '@/components/ProfileScreen';
import { SocialFeedEnhanced } from '@/components/SocialFeedEnhanced';
import { CreatePostEnhanced } from '@/components/CreatePostEnhanced';
import { GroupPlannerScreen } from '@/components/GroupPlannerScreen';
import { GroupsScreen } from '@/components/GroupsScreen';
import { FamilyTreeVisual } from '@/components/FamilyTreeVisual';
import { SplashScreen } from '@/components/SplashScreen';
import { AuthScreen } from '@/components/AuthScreen';
import { ContributeTempleSheet } from '@/components/ContributeTempleSheet';
import { FreelancerProfile } from '@/components/FreelancerProfile';
import { EventPlanningScreen } from '@/components/EventPlanningScreen';
import { mockTemples } from '@/data/mockData';
import { toast } from '@/hooks/use-toast';

type Screen = 'home' | 'search' | 'bookings' | 'rewards' | 'profile' | 'temple-detail' | 'booking-flow' | 'social' | 'create-post' | 'group-planner' | 'groups' | 'family-tree' | 'freelancer-profile' | 'event-planning';
type AppState = 'splash' | 'auth' | 'main';

const Index = () => {
  const [appState, setAppState] = useState<AppState>('splash');
  const [activeTab, setActiveTab] = useState('home');
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedTemple, setSelectedTemple] = useState<Temple | null>(null);
  const [selectedSeva, setSelectedSeva] = useState<Seva | null>(null);
  const [selectedFreelancer, setSelectedFreelancer] = useState<Freelancer | null>(null);
  const [showContributeSheet, setShowContributeSheet] = useState(false);
  const [temples, setTemples] = useState<Temple[]>(mockTemples);

  // Check if user is authenticated (simulated)
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('temple_seva_auth');
    if (isAuthenticated) {
      setAppState('main');
    }
  }, []);

  const handleSplashComplete = () => {
    const isAuthenticated = localStorage.getItem('temple_seva_auth');
    if (isAuthenticated) {
      setAppState('main');
    } else {
      setAppState('auth');
    }
  };

  const handleAuthComplete = () => {
    localStorage.setItem('temple_seva_auth', 'true');
    setAppState('main');
  };

  const handleSelectTemple = (temple: Temple) => {
    setSelectedTemple(temple);
    setCurrentScreen('temple-detail');
  };

  const handleSelectFreelancer = (freelancer: Freelancer) => {
    setSelectedFreelancer(freelancer);
    setCurrentScreen('freelancer-profile');
  };

  const handleBookSeva = (seva: Seva) => {
    setSelectedSeva(seva);
    setCurrentScreen('booking-flow');
  };

  const handleBack = () => {
    if (currentScreen === 'booking-flow') {
      setCurrentScreen('temple-detail');
      setSelectedSeva(null);
    } else if (currentScreen === 'temple-detail') {
      setCurrentScreen(activeTab as Screen);
      setSelectedTemple(null);
    } else if (currentScreen === 'freelancer-profile') {
      setCurrentScreen(activeTab as Screen);
      setSelectedFreelancer(null);
    } else if (currentScreen === 'event-planning') {
      setCurrentScreen(activeTab as Screen);
    }
  };

  const handleBookingComplete = () => {
    setCurrentScreen('home');
    setActiveTab('home');
    setSelectedTemple(null);
    setSelectedSeva(null);
    toast({
      title: "Booking Confirmed!",
      description: "Your seva has been booked successfully. Check your bookings for details.",
    });
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setCurrentScreen(tab as Screen);
    setSelectedTemple(null);
    setSelectedSeva(null);
  };

  const handleCreatePost = () => {
    setCurrentScreen('create-post');
  };

  const handlePostComplete = () => {
    setCurrentScreen('social');
    setActiveTab('social');
    toast({
      title: "Post Shared!",
      description: "Your experience has been shared with the community.",
    });
  };

  const handleOpenGroupPlanner = () => {
    setCurrentScreen('group-planner');
  };

  const handleOpenGroups = () => {
    setCurrentScreen('groups');
  };

  const handleOpenFamilyTree = () => {
    setCurrentScreen('family-tree');
  };

  const handleOpenContribute = () => {
    setShowContributeSheet(true);
  };

  const handleOpenEventPlanning = () => {
    setCurrentScreen('event-planning');
  };

  const handleEventComplete = (event: Event) => {
    setCurrentScreen(activeTab as Screen);
    toast({
      title: "Event Planned!",
      description: `Your ${event.occasion} event has been created. You earned ${event.creditsEarned} credits!`,
    });
  };

  const handleContributeTemple = (templeData: Omit<Temple, 'id' | 'rating' | 'reviewCount'>) => {
    const newTemple: Temple = {
      ...templeData,
      id: `user-${Date.now()}`,
      rating: 0,
      reviewCount: 0,
    };
    setTemples([newTemple, ...temples]);
    toast({
      title: "Temple Added!",
      description: "Thank you for contributing. Your temple has been added.",
    });
  };

  // Render Splash Screen
  if (appState === 'splash') {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  // Render Auth Screen
  if (appState === 'auth') {
    return <AuthScreen onComplete={handleAuthComplete} />;
  }

  // Render full-screen flows without nav
  if (currentScreen === 'temple-detail' && selectedTemple) {
    return (
      <TempleDetailTabs 
        temple={selectedTemple} 
        onBack={handleBack}
        onBookSeva={handleBookSeva}
      />
    );
  }

  if (currentScreen === 'booking-flow' && selectedTemple && selectedSeva) {
    return (
      <BookingFlow 
        temple={selectedTemple}
        seva={selectedSeva}
        onBack={handleBack}
        onComplete={handleBookingComplete}
      />
    );
  }

  if (currentScreen === 'create-post') {
    return (
      <CreatePostEnhanced 
        onBack={() => setCurrentScreen('social')}
        onPost={handlePostComplete}
      />
    );
  }

  if (currentScreen === 'group-planner') {
    return (
      <GroupPlannerScreen 
        onBack={() => {
          setCurrentScreen(activeTab as Screen);
        }}
      />
    );
  }

  if (currentScreen === 'groups') {
    return (
      <GroupsScreen 
        onBack={() => {
          setCurrentScreen(activeTab as Screen);
        }}
      />
    );
  }

  if (currentScreen === 'family-tree') {
    return (
      <FamilyTreeVisual 
        onBack={() => {
          setCurrentScreen('profile');
          setActiveTab('profile');
        }}
      />
    );
  }

  if (currentScreen === 'freelancer-profile' && selectedFreelancer) {
    return (
      <FreelancerProfile 
        freelancer={selectedFreelancer}
        onBack={handleBack}
      />
    );
  }

  if (currentScreen === 'event-planning') {
    return (
      <EventPlanningScreen 
        onBack={() => {
          setCurrentScreen(activeTab as Screen);
        }}
        onComplete={handleEventComplete}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Show header only on home */}
      {activeTab === 'home' && <Header />}

      {/* Main Content */}
      <main>
        {activeTab === 'home' && (
          <HomeScreen 
            onSelectTemple={handleSelectTemple} 
            onSelectFreelancer={handleSelectFreelancer}
            onOpenGroupPlanner={handleOpenGroupPlanner}
            onOpenContribute={handleOpenContribute}
            onOpenGroups={handleOpenGroups}
            onOpenEventPlanning={handleOpenEventPlanning}
          />
        )}
        {activeTab === 'search' && (
          <ExploreScreen onSelectTemple={handleSelectTemple} />
        )}
        {activeTab === 'social' && (
          <SocialFeedEnhanced onCreatePost={handleCreatePost} />
        )}
        {activeTab === 'bookings' && <BookingsScreen />}
        {activeTab === 'rewards' && <RewardsScreen />}
        {activeTab === 'profile' && (
          <ProfileScreen 
            onOpenFamilyTree={handleOpenFamilyTree}
            onOpenGroupPlanner={handleOpenGroupPlanner}
            onOpenGroups={handleOpenGroups}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Contribute Temple Sheet */}
      <ContributeTempleSheet 
        isOpen={showContributeSheet}
        onClose={() => setShowContributeSheet(false)}
        onSubmit={handleContributeTemple}
      />
    </div>
  );
};

export default Index;
