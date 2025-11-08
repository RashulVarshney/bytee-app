import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Calendar, Clock, MapPin, Users } from 'lucide-react-native';
import { Event } from '../../types';

interface EventCardProps {
  event: Event;
  onJoin?: () => void;
}

export const EventCard: React.FC<EventCardProps> = ({ event, onJoin }) => {
  const getEventTypeColor = (type: string) => {
    const colors = {
      Workshop: { bg: '#DBEAFE', text: '#2563EB' },
      Meetup: { bg: '#FED7AA', text: '#EA580C' },
      'Study Group': { bg: '#DCFCE7', text: '#16A34A' },
      Hackathon: { bg: '#FEF3C7', text: '#D97706' },
      Social: { bg: '#FCE7F3', text: '#DB2777' },
    };
    return colors[type as keyof typeof colors] || { bg: '#F3F4F6', text: '#6B7280' };
  };

  const typeColor = getEventTypeColor(event.type);
  const spotsLeft = event.maxAttendees - event.attendees;
  const isAlmostFull = spotsLeft <= 5;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={[styles.typeBadge, { backgroundColor: typeColor.bg }]}>
          <Text style={[styles.typeText, { color: typeColor.text }]}>
            {event.type}
          </Text>
        </View>
        {isAlmostFull && (
          <View style={styles.urgentBadge}>
            <Text style={styles.urgentText}>
              Only {spotsLeft} spots left!
            </Text>
          </View>
        )}
      </View>

      {/* Title & Organizer */}
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.organizer}>by {event.organizer}</Text>

      {/* Description */}
      <Text style={styles.description} numberOfLines={2}>
        {event.description}
      </Text>

      {/* Event Details */}
      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Calendar color="#6B7280" size={16} />
          <Text style={styles.detailText}>{event.date}</Text>
        </View>
        <View style={styles.detailRow}>
          <Clock color="#6B7280" size={16} />
          <Text style={styles.detailText}>{event.time}</Text>
        </View>
        <View style={styles.detailRow}>
          <MapPin color="#6B7280" size={16} />
          <Text style={styles.detailText}>{event.location}</Text>
        </View>
        <View style={styles.detailRow}>
          <Users color="#6B7280" size={16} />
          <Text style={styles.detailText}>
            {event.attendees}/{event.maxAttendees} attending
          </Text>
        </View>
      </View>

      {/* Tags */}
      {event.tags.length > 0 && (
        <View style={styles.tags}>
          {event.tags.slice(0, 3).map((tag, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Join Button */}
      <TouchableOpacity 
        style={[
          styles.joinButton,
          spotsLeft === 0 && styles.joinButtonDisabled
        ]} 
        onPress={onJoin}
        disabled={spotsLeft === 0}
      >
        <Text style={[
          styles.joinButtonText,
          spotsLeft === 0 && styles.joinButtonTextDisabled
        ]}>
          {spotsLeft === 0 ? 'Event Full' : 'Join Event'}
        </Text>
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
    alignItems: 'center',
    marginBottom: 12,
    flexWrap: 'wrap',
    gap: 8,
  },
  typeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  typeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  urgentBadge: {
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  urgentText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#DC2626',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  organizer: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 12,
  },
  details: {
    gap: 8,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 13,
    color: '#6B7280',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 12,
  },
  tag: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagText: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '500',
  },
  joinButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  joinButtonDisabled: {
    backgroundColor: '#F3F4F6',
  },
  joinButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  joinButtonTextDisabled: {
    color: '#9CA3AF',
  },
});