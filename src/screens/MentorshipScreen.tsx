import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Briefcase, GraduationCap, Code, Users as UsersIcon } from 'lucide-react-native';
import { MentorCard } from '../components/mentorship/MentorCard';
import { Mentor, MentorCategory } from '../types';

// Sample mentor data
const allMentors: Mentor[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    title: 'Senior SDE @ Google',
    category: 'Career Guidance',
    rating: 4.9,
    sessionsCompleted: 47,
    expertise: ['Resume Review', 'Interview Prep', 'Career Planning', 'Networking'],
    bio: 'Helping students land their dream tech jobs. I have 5+ years at Google and have interviewed 100+ candidates.',
  },
  {
    id: '2',
    name: 'Raj Patel',
    title: 'Product Manager @ Microsoft',
    category: 'Career Guidance',
    rating: 4.8,
    sessionsCompleted: 38,
    expertise: ['PM Interviews', 'Product Strategy', 'Case Studies'],
    bio: 'Former consultant turned PM. Happy to help with product management career paths and interview prep.',
  },
  {
    id: '3',
    name: 'Dr. Emily Watson',
    title: 'PhD in Computer Science',
    category: 'Academic Support',
    rating: 5.0,
    sessionsCompleted: 62,
    expertise: ['Algorithms', 'Data Structures', 'Theory of Computation', 'Research'],
    bio: 'PhD from Stanford. Love teaching complex CS concepts in simple terms. Great for exam prep and research guidance.',
  },
  {
    id: '4',
    name: 'Alex Kumar',
    title: 'Full Stack Developer',
    category: 'Project Help',
    rating: 4.7,
    sessionsCompleted: 55,
    expertise: ['React', 'Node.js', 'Database Design', 'System Design'],
    bio: 'Built 10+ production apps. Can help with your side projects, hackathons, and capstone projects.',
  },
  {
    id: '5',
    name: 'Priya Sharma',
    title: 'Leadership Coach',
    category: 'Soft Skills',
    rating: 4.9,
    sessionsCompleted: 71,
    expertise: ['Public Speaking', 'Leadership', 'Communication', 'Time Management'],
    bio: 'Former TEDx speaker. Specializing in helping introverted engineers become confident communicators.',
  },
  {
    id: '6',
    name: 'Mike Johnson',
    title: 'Senior Data Scientist',
    category: 'Academic Support',
    rating: 4.8,
    sessionsCompleted: 43,
    expertise: ['Machine Learning', 'Statistics', 'Python', 'Data Analysis'],
    bio: 'Making ML and statistics accessible. Perfect for course help and project guidance in AI/ML.',
  },
  {
    id: '7',
    name: 'Lisa Zhang',
    title: 'Engineering Manager @ Amazon',
    category: 'Career Guidance',
    rating: 4.9,
    sessionsCompleted: 52,
    expertise: ['System Design', 'Leadership', 'Career Growth', 'Coding Interviews'],
    bio: '10 years in tech, managed teams of 20+. Help with technical interviews and career progression.',
  },
  {
    id: '8',
    name: 'David Park',
    title: 'Mobile Dev Lead',
    category: 'Project Help',
    rating: 4.6,
    sessionsCompleted: 34,
    expertise: ['React Native', 'iOS', 'Android', 'App Architecture'],
    bio: 'Shipped apps with 1M+ downloads. Can help debug, architect, and launch your mobile projects.',
  },
];

const categories: { id: MentorCategory; icon: any; title: string; description: string }[] = [
  {
    id: 'Career Guidance',
    icon: Briefcase,
    title: 'Career Guidance',
    description: 'Get advice on internships, placements, and career paths from seniors who\'ve been there',
  },
  {
    id: 'Academic Support',
    icon: GraduationCap,
    title: 'Academic Support',
    description: 'Clear doubts, learn study techniques, and ace your exams with peer mentoring',
  },
  {
    id: 'Project Help',
    icon: Code,
    title: 'Project Help',
    description: 'Collaborate on projects, get code reviews, and learn best practices',
  },
  {
    id: 'Soft Skills',
    icon: UsersIcon,
    title: 'Soft Skills',
    description: 'Improve communication, leadership, and interview skills through peer learning',
  },
];

export const MentorshipScreen: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<MentorCategory | 'All'>('All');

  const filteredMentors = selectedCategory === 'All' 
    ? allMentors 
    : allMentors.filter(mentor => mentor.category === selectedCategory);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Mentorship <Text style={styles.titleOrange}>Over Chai</Text></Text>
        <Text style={styles.subtitle}>
          Connect with seniors and peers for guidance, support, and knowledge sharing in a friendly environment
        </Text>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Category Cards */}
        {selectedCategory === 'All' && (
          <View style={styles.categoriesSection}>
            <Text style={styles.sectionTitle}>Choose Your Path</Text>
            <View style={styles.categoryGrid}>
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <TouchableOpacity
                    key={category.id}
                    style={styles.categoryCard}
                    onPress={() => setSelectedCategory(category.id)}
                  >
                    <View style={styles.categoryIcon}>
                      <Icon color="#3B82F6" size={28} />
                    </View>
                    <Text style={styles.categoryTitle}>{category.title}</Text>
                    <Text style={styles.categoryDescription}>{category.description}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

        {/* Filter Pills */}
        <View style={styles.filterSection}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterContainer}
          >
            <TouchableOpacity
              style={[
                styles.filterPill,
                selectedCategory === 'All' && styles.filterPillActive
              ]}
              onPress={() => setSelectedCategory('All')}
            >
              <Text style={[
                styles.filterText,
                selectedCategory === 'All' && styles.filterTextActive
              ]}>
                All Mentors
              </Text>
            </TouchableOpacity>
            {categories.map(cat => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.filterPill,
                  selectedCategory === cat.id && styles.filterPillActive
                ]}
                onPress={() => setSelectedCategory(cat.id)}
              >
                <Text style={[
                  styles.filterText,
                  selectedCategory === cat.id && styles.filterTextActive
                ]}>
                  {cat.title}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Mentors List */}
        <View style={styles.mentorsSection}>
          <View style={styles.mentorsHeader}>
            <Text style={styles.sectionTitle}>
              {selectedCategory === 'All' ? 'All Mentors' : selectedCategory}
            </Text>
            <Text style={styles.mentorCount}>
              {filteredMentors.length} {filteredMentors.length === 1 ? 'mentor' : 'mentors'}
            </Text>
          </View>
          <View style={styles.mentorsList}>
            {filteredMentors.map(mentor => (
              <MentorCard key={mentor.id} mentor={mentor} />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 90,
    paddingHorizontal: 16,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  titleOrange: {
    color: '#F97316',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingBottom: 100,
  },
  categoriesSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  categoryGrid: {
    gap: 12,
  },
  categoryCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 6,
  },
  categoryDescription: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
  filterSection: {
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  filterContainer: {
    paddingHorizontal: 16,
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  filterPillActive: {
    backgroundColor: '#F97316',
    borderColor: '#F97316',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  mentorsSection: {
    padding: 16,
  },
  mentorsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  mentorCount: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  mentorsList: {
    gap: 12,
  },
});