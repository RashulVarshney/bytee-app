import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Coffee, User } from 'lucide-react-native';

interface NavBarProps {
  isAuthenticated?: boolean;
  onSignIn?: () => void;
  onSignOut?: () => void;
}

export const NavBar: React.FC<NavBarProps> = ({ 
  isAuthenticated = false, 
  onSignIn, 
  onSignOut 
}) => (
  <View style={styles.container}>
    <View style={styles.content}>
      <View style={styles.logoContainer}>
        <Coffee color="#F97316" size={24} />
        <Text style={styles.logoText}>bytee</Text>
      </View>
      {isAuthenticated ? (
        <View style={styles.profileIconContainer}>
          <User color="#3B82F6" size={24} />
        </View>
      ) : (
        <TouchableOpacity style={styles.signInButton} onPress={onSignIn}>
          <Text style={styles.signInText}>Sign In</Text>
        </TouchableOpacity>
      )}
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    zIndex: 50,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: 48,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3B82F6',
  },
  signInButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  signInText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  profileIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
});