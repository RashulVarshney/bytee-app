import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { Search, SlidersHorizontal, Plus } from 'lucide-react-native';
import { SkillCard } from '../components/skills/SkillCard';
import { Skill, SkillCategory } from '../types';

interface SkillExchangeScreenProps {
  onNavigate?: (screen: any) => void;
}

// Sample skills data
const allSkills: Skill[] = [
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
  },
  {
    id: '3',
    category: 'Academics',
    title: 'Data Structures Help',
    author: 'Mike Johnson',
    rating: 4.7,
    duration: '1 hour',
    description: 'One-on-one help with DSA concepts and problem-solving'
  },
  {
    id: '4',
    category: 'Soft Skills',
    title: 'Public Speaking Tips',
    author: 'Priya Sharma',
    rating: 4.6,
    duration: '1 hour',
    description: 'Overcome stage fear and improve presentation skills'
  },
  {
    id: '5',
    category: 'Tech',
    title: 'Python for Beginners',
    author: 'Alex Kumar',
    rating: 4.9,
    duration: '1.5 hours',
    description: 'Start your programming journey with Python basics'
  },
  {
    id: '6',
    category: 'Career',
    title: 'Interview Preparation',
    author: 'Lisa Zhang',
    rating: 4.8,
    duration: '1 hour',
    description: 'Mock interviews and tips for technical interviews'
  },
  {
    id: '7',
    category: 'Tech',
    title: 'React Native Intro',
    author: 'David Park',
    rating: 4.7,
    duration: '2 hours',
    description: 'Build your first mobile app with React Native'
  },
  {
    id: '8',
    category: 'Academics',
    title: 'Calculus Tutoring',
    author: 'Emma Wilson',
    rating: 4.9,
    duration: '1 hour',
    description: 'Clear your doubts in differential and integral calculus'
  },
  {
    id: '9',
    category: 'Soft Skills',
    title: 'Time Management',
    author: 'James Lee',
    rating: 4.5,
    duration: '45 mins',
    description: 'Learn to balance academics, projects, and personal life'
  },
  {
    id: '10',
    category: 'Career',
    title: 'LinkedIn Profile Boost',
    author: 'Nina Patel',
    rating: 4.8,
    duration: '1 hour',
    description: 'Optimize your LinkedIn profile to attract recruiters'
  },
];

const categories: SkillCategory[] = ['Tech', 'Career', 'Academics', 'Soft Skills'];

export const SkillExchangeScreen: React.FC<SkillExchangeScreenProps> = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | 'All'>('All');
  const [showFilters, setShowFilters] = useState(false);

  // Filter skills based on search and category
  const filteredSkills = allSkills.filter(skill => {
    const matchesSearch = skill.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         skill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         skill.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || skill.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.titleSection}>
          <Text style={styles.title}>Skill <Text style={styles.titleBlue}>Exchange Board</Text></Text>
          <Text style={styles.subtitle}>
            Browse available skills or post what you can offer. Everything costs just a cup of chai!
          </Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Search color="#9CA3AF" size={20} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search skills, people, topics..."
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity 
            style={styles.filterButton}
            onPress={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal color="#3B82F6" size={20} />
          </TouchableOpacity>
        </View>

        {/* Category Tabs */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
          contentContainerStyle={styles.categoryContainer}
        >
          <TouchableOpacity
            style={[
              styles.categoryTab,
              selectedCategory === 'All' && styles.categoryTabActive
            ]}
            onPress={() => setSelectedCategory('All')}
          >
            <Text style={[
              styles.categoryText,
              selectedCategory === 'All' && styles.categoryTextActive
            ]}>
              All
            </Text>
          </TouchableOpacity>
          {categories.map(category => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryTab,
                selectedCategory === category && styles.categoryTabActive
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
                styles.categoryText,
                selectedCategory === category && styles.categoryTextActive
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Results Count */}
        <View style={styles.resultsBar}>
          <Text style={styles.resultsText}>
            {filteredSkills.length} {filteredSkills.length === 1 ? 'skill' : 'skills'} available
          </Text>
        </View>
      </View>

      {/* Skills Grid */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.skillsContainer}
        showsVerticalScrollIndicator={false}
      >
        {filteredSkills.length > 0 ? (
          filteredSkills.map(skill => (
            <SkillCard key={skill.id} skill={skill} />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyTitle}>No skills found</Text>
            <Text style={styles.emptyText}>
              Try adjusting your search or filters
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab}>
        <Plus color="#FFFFFF" size={24} />
      </TouchableOpacity>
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
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  titleSection: {
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  titleBlue: {
    color: '#3B82F6',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
  },
  filterButton: {
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  categoryScroll: {
    marginBottom: 12,
  },
  categoryContainer: {
    gap: 8,
    paddingRight: 16,
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryTabActive: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  resultsBar: {
    paddingVertical: 8,
  },
  resultsText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  skillsContainer: {
    padding: 16,
    gap: 16,
    paddingBottom: 100,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: 90,
    right: 16,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});