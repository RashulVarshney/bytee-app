import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { NavBar } from './src/components/common/NavBar';
import { BottomTabNavigator } from './src/navigation/BottomTabNavigator';
import { HomeScreen } from './src/screens/HomeScreen';
import { SkillExchangeScreen } from './src/screens/SkillExchangeScreen';
import { MentorshipScreen } from './src/screens/MentorshipScreen';
import { EventsScreen } from './src/screens/EventsScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { ForumScreen } from './src/screens/ForumScreen';
import { CreditsScreen } from './src/screens/CreditsScreen';
import { TrustScoreScreen } from './src/screens/TrustScoreScreen';
import { AnonymousQAScreen } from './src/screens/AnonymousQ&AScreen';
import { SignInScreen } from './src/screens/auth/SignInScreen';
import { Screen } from './src/types';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('Home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleSignIn = () => {
    setIsAuthenticated(true);
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setCurrentScreen('Home');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Home':
        return <HomeScreen onNavigate={setCurrentScreen} />;
      case 'SkillExchange':
        return <SkillExchangeScreen />;
      case 'Mentorship':
        return <MentorshipScreen />;
      case 'Forum':
        return <ForumScreen />;
      case 'Events':
        return <EventsScreen />;
      case 'Profile':
        return <ProfileScreen onNavigate={setCurrentScreen} />;
      case 'Credits':
        return <CreditsScreen onNavigate={setCurrentScreen} />;
      case 'TrustScore':
        return <TrustScoreScreen onNavigate={setCurrentScreen} />;
      case 'AnonymousQ&A':
        return <AnonymousQAScreen onBack={() => setCurrentScreen('Home')} />;
      default:
        return <HomeScreen onNavigate={setCurrentScreen} />;
    }
  };

  // Show sign in screen if not authenticated
  if (!isAuthenticated) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <SignInScreen onSignIn={handleSignIn} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <NavBar 
        isAuthenticated={isAuthenticated} 
        onSignOut={handleSignOut}
      />
      {renderScreen()}
      <BottomTabNavigator currentScreen={currentScreen} onNavigate={setCurrentScreen} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
});

export default App;