import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Coffee, BookOpen, Users, Calendar, User } from 'lucide-react-native';
import { Screen, NavTab } from '../types';

interface BottomNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export const BottomTabNavigator: React.FC<BottomNavProps> = ({ currentScreen, onNavigate }) => {
  const tabs: NavTab[] = [
    { id: 'Home', icon: Coffee, label: 'Home' },
    { id: 'SkillExchange', icon: BookOpen, label: 'Exchange' },
    { id: 'Mentorship', icon: Users, label: 'Mentorship' },
    { id: 'Events', icon: Calendar, label: 'Events' },
    { id: 'Profile', icon: User, label: 'Profile' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentScreen === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              onPress={() => onNavigate(tab.id)}
              style={styles.tab}
            >
              <Icon 
                color={isActive ? '#3B82F6' : '#9CA3AF'} 
                size={24} 
              />
              <Text style={[
                styles.label,
                isActive ? styles.labelActive : styles.labelInactive
              ]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    zIndex: 50,
  },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 8,
    paddingBottom: 20, // Account for bottom safe area
  },
  tab: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  label: {
    fontSize: 12,
  },
  labelActive: {
    color: '#3B82F6',
    fontWeight: '500',
  },
  labelInactive: {
    color: '#9CA3AF',
  },
});
