import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { 
  Coffee, 
  Star, 
  Award, 
  Calendar, 
  Edit3, 
  Settings,
  BookOpen,
  Users,
  TrendingUp,
  ChevronRight
} from 'lucide-react-native';
import { UserProfile, Activity, Screen } from '../types';

interface ProfileScreenProps {
  onNavigate: (screen: Screen) => void;
}

// Sample user data
const userData: UserProfile = {
  id: '1',
  name: 'Alex Kumar',
  email: 'alex.kumar@college.edu',
  college: 'National Institute of Technology',
  year: '3rd Year',
  major: 'Computer Science',
  bio: 'Full-stack developer passionate about building impactful products. Love teaching and learning from peers!',
  chaiCredits: 12,
  skillsOffered: ['React', 'Node.js', 'Python', 'System Design'],
  skillsRequested: ['Machine Learning', 'DevOps', 'UI/UX Design'],
  stats: {
    sessionsCompleted: 23,
    rating: 4.8,
    reviewsCount: 18,
    joined: 'Jan 2024',
  },
};

// Sample activity data
const recentActivity: Activity[] = [
  {
    id: '1',
    type: 'skill',
    title: 'Taught Web Development Basics',
    date: '2 days ago',
    credits: 1,
  },
  {
    id: '2',
    type: 'mentorship',
    title: 'Career guidance session with Sarah Chen',
    date: '5 days ago',
    credits: -1,
  },
  {
    id: '3',
    type: 'event',
    title: 'Attended Coffee & Code Meetup',
    date: '1 week ago',
    credits: 0,
  },
  {
    id: '4',
    type: 'skill',
    title: 'Learned DSA concepts from Mike',
    date: '1 week ago',
    credits: -1,
  },
  {
    id: '5',
    type: 'skill',
    title: 'Helped with React Native project',
    date: '2 weeks ago',
    credits: 1,
  },
];

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ onNavigate }) => {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'skill': return BookOpen;
      case 'mentorship': return Users;
      case 'event': return Calendar;
      default: return BookOpen;
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.settingsButton}>
          <Settings color="#6B7280" size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Card */}
        <View style={styles.profileCard}>
          {/* Avatar */}
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {userData.name.split(' ').map(n => n[0]).join('')}
              </Text>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Edit3 color="#3B82F6" size={16} />
            </TouchableOpacity>
          </View>

          {/* User Info */}
          <Text style={styles.name}>{userData.name}</Text>
          <Text style={styles.email}>{userData.email}</Text>
          <Text style={styles.college}>
            {userData.year} • {userData.major}
          </Text>
          <Text style={styles.collegeName}>{userData.college}</Text>

          {/* Bio */}
          <Text style={styles.bio}>{userData.bio}</Text>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <View style={styles.statIconContainer}>
                <Award color="#3B82F6" size={20} />
              </View>
              <Text style={styles.statNumber}>{userData.stats.sessionsCompleted}</Text>
              <Text style={styles.statLabel}>Sessions</Text>
            </View>
            <View style={styles.statBox}>
              <View style={styles.statIconContainer}>
                <Star color="#EAB308" size={20} />
              </View>
              <Text style={styles.statNumber}>{userData.stats.rating}</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
            <View style={styles.statBox}>
              <View style={styles.statIconContainer}>
                <Coffee color="#F97316" size={20} />
              </View>
              <Text style={styles.statNumber}>{userData.chaiCredits}</Text>
              <Text style={styles.statLabel}>Chai Credits</Text>
            </View>
          </View>
        </View>

        {/* Chai Credits Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Coffee color="#F97316" size={24} />
            <Text style={styles.sectionTitle}>Chai Credits Balance</Text>
          </View>
          <View style={styles.creditsCard}>
            <View style={styles.creditsHeader}>
              <View>
                <Text style={styles.creditsAmount}>{userData.chaiCredits}</Text>
                <Text style={styles.creditsLabel}>Available Credits</Text>
              </View>
              <View style={styles.creditsBadge}>
                <TrendingUp color="#10B981" size={16} />
                <Text style={styles.creditsChange}>+3 this week</Text>
              </View>
            </View>
            <Text style={styles.creditsInfo}>
              Earn credits by teaching skills. Use them to learn from others!
            </Text>
            <TouchableOpacity 
              style={styles.creditsButton}
              onPress={() => onNavigate('Credits')}
            >
              <Text style={styles.creditsButtonText}>Learn About Credits</Text>
              <ChevronRight color="#3B82F6" size={16} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Skills Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skills I Offer</Text>
          <View style={styles.skillsContainer}>
            {userData.skillsOffered.map((skill, index) => (
              <View key={index} style={styles.skillChip}>
                <Text style={styles.skillChipText}>{skill}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.addSkillChip}>
              <Text style={styles.addSkillText}>+ Add Skill</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skills I Want to Learn</Text>
          <View style={styles.skillsContainer}>
            {userData.skillsRequested.map((skill, index) => (
              <View key={index} style={[styles.skillChip, styles.skillChipSecondary]}>
                <Text style={styles.skillChipTextSecondary}>{skill}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.addSkillChip}>
              <Text style={styles.addSkillText}>+ Add Skill</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.activityList}>
            {recentActivity.map((activity) => {
              const Icon = getActivityIcon(activity.type);
              return (
                <View key={activity.id} style={styles.activityItem}>
                  <View style={styles.activityIconContainer}>
                    <Icon color="#6B7280" size={18} />
                  </View>
                  <View style={styles.activityContent}>
                    <Text style={styles.activityTitle}>{activity.title}</Text>
                    <Text style={styles.activityDate}>{activity.date}</Text>
                  </View>
                  {activity.credits !== 0 && (
                    <View style={[
                      styles.creditsChangeContainer,
                      activity.credits > 0 ? styles.creditsPositive : styles.creditsNegative
                    ]}>
                      <Coffee 
                        color={activity.credits > 0 ? '#10B981' : '#EF4444'} 
                        size={14} 
                      />
                      <Text style={[
                        styles.creditsChangeText,
                        activity.credits > 0 ? styles.creditsPositiveText : styles.creditsNegativeText
                      ]}>
                        {activity.credits > 0 ? '+' : ''}{activity.credits}
                      </Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsList}>
            <TouchableOpacity style={styles.actionItem}>
              <View style={styles.actionIcon}>
                <BookOpen color="#3B82F6" size={20} />
              </View>
              <Text style={styles.actionText}>My Sessions</Text>
              <ChevronRight color="#9CA3AF" size={20} />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionItem}
              onPress={() => onNavigate('TrustScore')}
            >
              <View style={styles.actionIcon}>
                <Award color="#3B82F6" size={20} />
              </View>
              <Text style={styles.actionText}>Trust Score</Text>
              <ChevronRight color="#9CA3AF" size={20} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionItem}>
              <View style={styles.actionIcon}>
                <Star color="#3B82F6" size={20} />
              </View>
              <Text style={styles.actionText}>Reviews & Ratings</Text>
              <ChevronRight color="#9CA3AF" size={20} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionItem}>
              <View style={styles.actionIcon}>
                <Settings color="#3B82F6" size={20} />
              </View>
              <Text style={styles.actionText}>Account Settings</Text>
              <ChevronRight color="#9CA3AF" size={20} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Member Since */}
        <View style={styles.memberSince}>
          <Calendar color="#6B7280" size={16} />
          <Text style={styles.memberSinceText}>
            Member since {userData.stats.joined}
          </Text>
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
    paddingTop: 60,
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  settingsButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingBottom: 100,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  editButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  college: {
    fontSize: 14,
    fontWeight: '500',
    color: '#3B82F6',
    marginBottom: 2,
  },
  collegeName: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 12,
  },
  bio: {
    fontSize: 14,
    color: '#374151',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  statIconContainer: {
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  section: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
  },
  creditsCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
  },
  creditsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  creditsAmount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#F97316',
  },
  creditsLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  creditsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  creditsChange: {
    fontSize: 12,
    fontWeight: '600',
    color: '#10B981',
  },
  creditsInfo: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 12,
    lineHeight: 18,
  },
  creditsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 8,
  },
  creditsButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3B82F6',
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillChip: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  skillChipText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  skillChipSecondary: {
    backgroundColor: '#EFF6FF',
  },
  skillChipTextSecondary: {
    color: '#3B82F6',
  },
  addSkillChip: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
  },
  addSkillText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6B7280',
  },
  activityList: {
    gap: 12,
  },
  activityItem: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  activityIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 2,
  },
  activityDate: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  creditsChangeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  creditsPositive: {
    backgroundColor: '#ECFDF5',
  },
  creditsNegative: {
    backgroundColor: '#FEF2F2',
  },
  creditsChangeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  creditsPositiveText: {
    color: '#10B981',
  },
  creditsNegativeText: {
    color: '#EF4444',
  },
  actionsList: {
    gap: 2,
  },
  actionItem: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: '#111827',
  },
  memberSince: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 20,
  },
  memberSinceText: {
    fontSize: 13,
    color: '#6B7280',
  },
});