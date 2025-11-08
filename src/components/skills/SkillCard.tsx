import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Coffee, Star, Clock } from 'lucide-react-native';
import { Skill } from '../../types';

interface SkillCardProps {
  skill: Skill;
  onConnect?: () => void;
}

export const SkillCard: React.FC<SkillCardProps> = ({ skill, onConnect }) => {
  const getCategoryStyle = (category: string) => {
    const styles = {
      Tech: { bg: '#FED7AA', text: '#EA580C' },
      Career: { bg: '#DBEAFE', text: '#2563EB' },
      Academics: { bg: '#FED7AA', text: '#EA580C' },
      'Soft Skills': { bg: '#FEF3C7', text: '#D97706' },
    };
    return styles[category as keyof typeof styles] || { bg: '#F3F4F6', text: '#6B7280' };
  };

  const categoryStyle = getCategoryStyle(skill.category);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={[styles.badge, { backgroundColor: categoryStyle.bg }]}>
          <Text style={[styles.badgeText, { color: categoryStyle.text }]}>
            {skill.category}
          </Text>
        </View>
        <Coffee color="#F97316" size={20} />
      </View>
      <Text style={styles.title}>{skill.title}</Text>
      <Text style={styles.description}>{skill.description}</Text>
      <View style={styles.footer}>
        <Text style={styles.author}>by {skill.author}</Text>
        <View style={styles.metadata}>
          <View style={styles.rating}>
            <Star color="#EAB308" size={16} fill="#EAB308" />
            <Text style={styles.ratingText}>{skill.rating}</Text>
          </View>
          <View style={styles.duration}>
            <Clock color="#6B7280" size={16} />
            <Text style={styles.durationText}>{skill.duration}</Text>
          </View>
        </View>
      </View>
      <TouchableOpacity style={styles.connectButton} onPress={onConnect}>
        <Text style={styles.connectButtonText}>Connect</Text>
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
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '500',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  author: {
    fontSize: 14,
    color: '#6B7280',
  },
  metadata: {
    flexDirection: 'row',
    gap: 12,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  duration: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  durationText: {
    fontSize: 14,
    color: '#6B7280',
  },
  connectButton: {
    backgroundColor: '#EFF6FF',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  connectButtonText: {
    color: '#3B82F6',
    fontSize: 14,
    fontWeight: '500',
  },
});