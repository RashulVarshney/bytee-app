import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Coffee, Award, TrendingUp, Gift } from 'lucide-react-native';
import { Screen } from '../types';

interface CreditsScreenProps {
  onNavigate: (screen: Screen) => void;
}

export const CreditsScreen: React.FC<CreditsScreenProps> = ({ onNavigate }) => {

  const creditValues = [
    { label: 'Quick Question (15 min)', credits: 1 },
    { label: 'Study Session (1 hour)', credits: 3 },
    { label: 'Project Review', credits: 4 },
    { label: 'Career Mentorship Session', credits: 5 },
  ];

  const features = [
    {
      Icon: Award,
      title: 'Fair Pricing',
      description: 'A charge limit ensures all exchanges are affordable and accessible to everyone in the community.',
    },
    {
      Icon: TrendingUp,
      title: 'Track Progress',
      description: 'Monitor your earned and spent credits. See how much you\'ve contributed to the community.',
    },
    {
      Icon: Gift,
      title: 'Bonus Credits',
      description: 'Earn bonus credits for exceptional contributions, high ratings, and consistent participation.',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Coffee size={64} color="#FF6B35" />
          <Text style={styles.title}>
            Tea/Coffee <Text style={styles.titleGradient}>Credits</Text>
          </Text>
          <Text style={styles.subtitle}>
            Our unique barter system where knowledge is exchanged for chai
          </Text>
        </View>

        {/* How Credits Work */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>How Credits Work</Text>
          <Text style={styles.cardDescription}>
            Credits are the symbolic currency of knowledge sharing on bytee
          </Text>

          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Earn Credits</Text>
              <Text style={styles.stepText}>
                Help others by sharing your knowledge, tutoring, or providing mentorship. Receive credits as appreciation.
              </Text>
            </View>
          </View>

          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Spend Credits</Text>
              <Text style={styles.stepText}>
                Use your earned credits to request help, get mentorship, or join study sessions with others.
              </Text>
            </View>
          </View>

          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Redeem for Real Chai</Text>
              <Text style={styles.stepText}>
                Accumulated credits can be redeemed for actual tea/coffee at campus cafeterias or partner outlets.
              </Text>
            </View>
          </View>
        </View>

        {/* Features Grid */}
        <View style={styles.featuresGrid}>
          {features.map((feature, index) => {
            const IconComponent = feature.Icon;
            return (
              <View key={index} style={styles.featureCard}>
                <IconComponent size={32} color="#FF6B35" />
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </View>
            );
          })}
        </View>

        {/* Credit Values */}
        <View style={styles.valuesCard}>
          <Text style={styles.valuesTitle}>Credit Values</Text>
          {creditValues.map((item, index) => (
            <View key={index} style={styles.valueRow}>
              <Text style={styles.valueLabel}>{item.label}</Text>
              <Text style={styles.valueCredits}>{item.credits} Credit{item.credits > 1 ? 's' : ''}</Text>
            </View>
          ))}
        </View>

        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollContent: {
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    paddingTop: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
    color: '#1A1A1A',
  },
  titleGradient: {
    color: '#FF6B35',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#FF6B35',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1A1A1A',
  },
  cardDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 20,
  },
  stepContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    color: '#1A1A1A',
  },
  stepText: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  featuresGrid: {
    marginBottom: 16,
  },
  featureCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
    color: '#1A1A1A',
  },
  featureDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  valuesCard: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  valuesTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  valueRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  valueLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: '#FFFFFF',
    flex: 1,
  },
  valueCredits: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  backButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
});