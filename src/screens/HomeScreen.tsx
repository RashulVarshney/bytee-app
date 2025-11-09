import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Coffee, BookOpen, Users, Calendar, ShieldQuestion } from 'lucide-react-native';
import { Button } from '../components/common/Button';
import { SkillCard } from '../components/skills/SkillCard';
import { QuickAccessCard } from '../components/common/QuickAccessCard';
import { Skill, Screen } from '../types';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
}

const featuredSkills: Skill[] = [
  {
    id: '1',
    category: 'Tech',
    title: 'Web Development Basics',
    author: 'Sarah Chen',
    rating: 4.8,
    duration: '1 hour',
    description: 'Learn HTML, CSS, and JavaScript fundamentals'
  },
  {
    id: '2',
    category: 'Career',
    title: 'Resume Review & Tips',
    author: 'Raj Patel',
    rating: 4.9,
    duration: '1 hour',
    description: 'Get your resume reviewed by a senior with multiple offers'
  }
];

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <View style={styles.heroHeader}>
          <Coffee color="#3B82F6" size={32} />
          <Text style={styles.heroSubtitle}>Knowledge Over Chai</Text>
        </View>
        <Text style={styles.heroTitle}>Share Knowledge,</Text>
        <Text style={styles.heroTitleBlue}>Build Community</Text>
        <Text style={styles.heroDescription}>
          bytee connects college students through a barter system of skills and mentorship. 
          Exchange knowledge for a cup of tea or coffee, not money.
        </Text>
        <View style={styles.heroButtons}>
          <Button 
            variant="primary" 
            fullWidth 
            icon
            onPress={() => onNavigate('SkillExchange')}
          >
            Start Exchanging
          </Button>
          <Button 
            variant="outline" 
            fullWidth
            onPress={() => onNavigate('Credits')}
          >
            How It Works
          </Button>
        </View>
      </View>

      {/* Stats Section */}
      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={styles.statNumberBlue}>5000+</Text>
          <Text style={styles.statLabel}>Students</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumberOrange}>10K+</Text>
          <Text style={styles.statLabel}>Exchanges</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumberBlue}>50+</Text>
          <Text style={styles.statLabel}>Colleges</Text>
        </View>
      </View>

      {/* Quick Access */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Access</Text>
        <View style={styles.quickAccessCards}>
          <QuickAccessCard
            icon={BookOpen}
            iconBgColor="#DBEAFE"
            iconColor="#3B82F6"
            title="Skill Exchange Board"
            subtitle="Browse available skills"
            onPress={() => onNavigate('SkillExchange')}
          />
          <QuickAccessCard
            icon={Users}
            iconBgColor="#FFEDD5"
            iconColor="#F97316"
            title="Find a Mentor"
            subtitle="Connect with seniors"
            onPress={() => onNavigate('Mentorship')}
          />
          <QuickAccessCard
            icon={ShieldQuestion}
            iconBgColor="#FFF7ED"
            iconColor="#F97316"
            title="Anonymous Q&A"
            subtitle="Ask questions safely"
            onPress={() => onNavigate('AnonymousQ&A')}
          />
          <QuickAccessCard
            icon={Calendar}
            iconBgColor="#DBEAFE"
            iconColor="#3B82F6"
            title="Upcoming Events"
            subtitle="Join meetups & workshops"
            onPress={() => onNavigate('Events')}
          />
        </View>
      </View>

      {/* Featured Skills */}
      <View style={[styles.section, styles.featuredSection]}>
        <View style={styles.featuredHeader}>
          <Text style={styles.sectionTitle}>Featured Skills</Text>
          <Text 
            style={styles.seeAll} 
            onPress={() => onNavigate('SkillExchange')}
          >
            See All
          </Text>
        </View>
        <View style={styles.skillCards}>
          {featuredSkills.map(skill => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  contentContainer: {
    paddingBottom: 100,
    paddingTop: 80,
  },
  hero: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  heroHeader: {
    marginBottom: 16,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '500',
    marginTop: 8,
  },
  heroTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  heroTitleBlue: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#3B82F6',
    marginBottom: 16,
  },
  heroDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 24,
  },
  heroButtons: {
    gap: 12,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    paddingVertical: 24,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumberBlue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3B82F6',
  },
  statNumberOrange: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F97316',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  quickAccessCards: {
    gap: 12,
  },
  featuredSection: {
    backgroundColor: '#F9FAFB',
  },
  featuredHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  seeAll: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '500',
  },
  skillCards: {
    gap: 12,
  },
});