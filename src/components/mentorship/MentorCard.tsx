import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Star, Coffee, Award } from 'lucide-react-native';
import { Mentor } from '../../types';

interface MentorCardProps {
  mentor: Mentor;
  onConnect?: () => void;
}

export const MentorCard: React.FC<MentorCardProps> = ({ mentor, onConnect }) => {
  return (
    <View style={styles.container}>
      {/* Avatar & Basic Info */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {mentor.name.split(' ').map(n => n[0]).join('')}
          </Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.name}>{mentor.name}</Text>
          <Text style={styles.title}>{mentor.title}</Text>
          <View style={styles.stats}>
            <View style={styles.statItem}>
              <Star color="#EAB308" size={14} fill="#EAB308" />
              <Text style={styles.statText}>{mentor.rating}</Text>
            </View>
            <View style={styles.statItem}>
              <Award color="#6B7280" size={14} />
              <Text style={styles.statText}>{mentor.sessionsCompleted} sessions</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Bio */}
      <Text style={styles.bio} numberOfLines={2}>{mentor.bio}</Text>

      {/* Expertise Tags */}
      <View style={styles.expertise}>
        {mentor.expertise.slice(0, 3).map((skill, index) => (
          <View key={index} style={styles.tag}>
            <Text style={styles.tagText}>{skill}</Text>
          </View>
        ))}
        {mentor.expertise.length > 3 && (
          <View style={styles.tag}>
            <Text style={styles.tagText}>+{mentor.expertise.length - 3}</Text>
          </View>
        )}
      </View>

      {/* Connect Button */}
      <TouchableOpacity style={styles.connectButton} onPress={onConnect}>
        <Coffee color="#3B82F6" size={16} />
        <Text style={styles.connectButtonText}>Request Mentorship</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  title: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 6,
  },
  stats: {
    flexDirection: 'row',
    gap: 12,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  bio: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 12,
  },
  expertise: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  tag: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: '500',
  },
  connectButton: {
    flexDirection: 'row',
    backgroundColor: '#EFF6FF',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  connectButtonText: {
    color: '#3B82F6',
    fontSize: 14,
    fontWeight: '600',
  },
});