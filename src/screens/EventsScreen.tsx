import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Calendar, Plus } from 'lucide-react-native';
import { EventCard } from '../components/events/EventCard';
import { Event, EventType } from '../types';

// Sample events data
const upcomingEvents: Event[] = [
  {
    id: '1',
    title: 'Web Development Bootcamp',
    type: 'Workshop',
    date: 'Nov 15, 2025',
    time: '2:00 PM - 5:00 PM',
    location: 'Tech Lab, Building A',
    organizer: 'Coding Club',
    attendees: 28,
    maxAttendees: 30,
    description: 'Learn modern web development with hands-on projects. Build your first website from scratch using HTML, CSS, and JavaScript.',
    tags: ['Beginner Friendly', 'Hands-on', 'Free Snacks'],
  },
  {
    id: '2',
    title: 'Coffee & Code Meetup',
    type: 'Meetup',
    date: 'Nov 12, 2025',
    time: '5:30 PM - 7:00 PM',
    location: 'Campus Cafe',
    organizer: 'bytee Community',
    attendees: 15,
    maxAttendees: 25,
    description: 'Casual meetup for developers. Share your projects, get feedback, and network with fellow students over chai!',
    tags: ['Networking', 'Casual', 'All Levels'],
  },
  {
    id: '3',
    title: 'DSA Study Group - Week 4',
    type: 'Study Group',
    date: 'Nov 10, 2025',
    time: '4:00 PM - 6:00 PM',
    location: 'Library Room 203',
    organizer: 'CS Students Union',
    attendees: 12,
    maxAttendees: 15,
    description: 'Continuing our DSA marathon. This week: Trees and Graphs. Solve problems together and learn from peers.',
    tags: ['Study', 'DSA', 'Collaborative'],
  },
  {
    id: '4',
    title: 'HackNIT 2025',
    type: 'Hackathon',
    date: 'Nov 20-21, 2025',
    time: '9:00 AM (20th)',
    location: 'Main Auditorium',
    organizer: 'Tech Society',
    attendees: 87,
    maxAttendees: 100,
    description: '24-hour hackathon with amazing prizes! Build innovative solutions to real-world problems. Mentors available.',
    tags: ['Competition', 'Prizes', 'Team Event'],
  },
  {
    id: '5',
    title: 'Resume Building Workshop',
    type: 'Workshop',
    date: 'Nov 14, 2025',
    time: '3:00 PM - 5:00 PM',
    location: 'Seminar Hall',
    organizer: 'Career Development Cell',
    attendees: 42,
    maxAttendees: 50,
    description: 'Learn to craft ATS-friendly resumes. Get tips from seniors placed at top companies. One-on-one review sessions.',
    tags: ['Career', 'Placements', 'Expert Session'],
  },
  {
    id: '6',
    title: 'Friday Game Night',
    type: 'Social',
    date: 'Nov 8, 2025',
    time: '7:00 PM - 10:00 PM',
    location: 'Common Room',
    organizer: 'Student Activities',
    attendees: 20,
    maxAttendees: 40,
    description: 'Unwind after a long week! Board games, card games, and casual hangout. Bring your favorite snacks.',
    tags: ['Fun', 'Relaxation', 'Games'],
  },
  {
    id: '7',
    title: 'AI/ML Workshop Series - Session 2',
    type: 'Workshop',
    date: 'Nov 18, 2025',
    time: '1:00 PM - 4:00 PM',
    location: 'Computer Lab 2',
    organizer: 'AI Club',
    attendees: 35,
    maxAttendees: 40,
    description: 'Dive into neural networks and deep learning. Prerequisites: Python basics and Session 1 attendance.',
    tags: ['Advanced', 'AI/ML', 'Hands-on'],
  },
  {
    id: '8',
    title: 'Interview Prep Meetup',
    type: 'Meetup',
    date: 'Nov 16, 2025',
    time: '6:00 PM - 8:00 PM',
    location: 'Student Lounge',
    organizer: 'Placement Prep Squad',
    attendees: 18,
    maxAttendees: 20,
    description: 'Mock interviews, behavioral questions practice, and tips from recently placed seniors.',
    tags: ['Interviews', 'Practice', 'Peer Learning'],
  },
];

const eventTypes: (EventType | 'All')[] = ['All', 'Workshop', 'Meetup', 'Study Group', 'Hackathon', 'Social'];

export const EventsScreen: React.FC = () => {
  const [selectedType, setSelectedType] = useState<EventType | 'All'>('All');

  const filteredEvents = selectedType === 'All'
    ? upcomingEvents
    : upcomingEvents.filter(event => event.type === selectedType);

  // Sort by date (upcoming first)
  const sortedEvents = [...filteredEvents].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleSection}>
          <Text style={styles.title}>Events & <Text style={styles.titleBlue}>Meetups</Text></Text>
          <Text style={styles.subtitle}>
            Join study groups, workshops, and casual chai sessions
          </Text>
        </View>
      </View>

      {/* Stats Banner */}
      <View style={styles.statsBanner}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{upcomingEvents.length}</Text>
          <Text style={styles.statLabel}>Upcoming Events</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>
            {upcomingEvents.reduce((sum, e) => sum + e.attendees, 0)}
          </Text>
          <Text style={styles.statLabel}>Students Joining</Text>
        </View>
      </View>

      {/* Filter Pills */}
      <View style={styles.filterSection}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContainer}
        >
          {eventTypes.map(type => (
            <TouchableOpacity
              key={type}
              style={[
                styles.filterPill,
                selectedType === type && styles.filterPillActive
              ]}
              onPress={() => setSelectedType(type)}
            >
              <Text style={[
                styles.filterText,
                selectedType === type && styles.filterTextActive
              ]}>
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Events List */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.eventsContainer}
        showsVerticalScrollIndicator={false}
      >
        {sortedEvents.length > 0 ? (
          <>
            <View style={styles.sectionHeader}>
              <Calendar color="#3B82F6" size={20} />
              <Text style={styles.sectionTitle}>
                {selectedType === 'All' ? 'All Events' : selectedType}
              </Text>
              <Text style={styles.eventCount}>
                ({sortedEvents.length})
              </Text>
            </View>
            {sortedEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📅</Text>
            <Text style={styles.emptyTitle}>No events found</Text>
            <Text style={styles.emptyText}>
              Try selecting a different category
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
    marginBottom: 0,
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
  statsBanner: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3B82F6',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E5E7EB',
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
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  eventsContainer: {
    padding: 16,
    gap: 16,
    paddingBottom: 100,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  eventCount: {
    fontSize: 16,
    color: '#6B7280',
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