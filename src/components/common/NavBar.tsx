import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Coffee } from 'lucide-react-native';

export const NavBar = () => (
  <View style={styles.container}>
    <View style={styles.content}>
      <View style={styles.logoContainer}>
        <Coffee color="#F97316" size={24} />
        <Text style={styles.logoText}>bytee</Text>
      </View>
      <TouchableOpacity style={styles.signInButton}>
        <Text style={styles.signInText}>Sign In</Text>
      </TouchableOpacity>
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
    paddingTop: 48, // Account for status bar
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
});