import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, TextInput, ScrollView } from 'react-native';
import { Coffee, Star, Clock, X, Send } from 'lucide-react-native';
import { Skill } from '../../types';

interface SkillCardProps {
  skill: Skill;
  onConnect?: () => void;
}

export const SkillCard: React.FC<SkillCardProps> = ({ skill, onConnect }) => {
  const [showContactModal, setShowContactModal] = useState(false);
  const [message, setMessage] = useState('');
  const [preferredTime, setPreferredTime] = useState('');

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

  const handleConnect = () => {
    setShowContactModal(true);
  };

  const handleSendRequest = () => {
    // TODO: Implement actual API call to send connection request
    console.log('Sending connection request:', {
      skillId: skill.id,
      message,
      preferredTime,
    });
    setShowContactModal(false);
    setMessage('');
    setPreferredTime('');
    // Show success message (you can add a toast/alert here)
    alert('Connection request sent to ' + skill.author + '!');
  };

  return (
    <>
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
        <TouchableOpacity style={styles.connectButton} onPress={handleConnect}>
          <Text style={styles.connectButtonText}>Connect</Text>
        </TouchableOpacity>
      </View>

      {/* Contact Modal */}
      <Modal
        visible={showContactModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowContactModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Header */}
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Connect with {skill.author}</Text>
                <TouchableOpacity 
                  onPress={() => setShowContactModal(false)}
                  style={styles.closeButton}
                >
                  <X color="#6B7280" size={24} />
                </TouchableOpacity>
              </View>

              {/* Skill Info */}
              <View style={styles.modalSkillInfo}>
                <Text style={styles.modalSkillTitle}>{skill.title}</Text>
                <View style={styles.modalSkillMeta}>
                  <View style={[styles.badge, { backgroundColor: categoryStyle.bg }]}>
                    <Text style={[styles.badgeText, { color: categoryStyle.text }]}>
                      {skill.category}
                    </Text>
                  </View>
                  <View style={styles.modalMetaItem}>
                    <Coffee color="#F97316" size={14} />
                    <Text style={styles.modalMetaText}>1 Chai Credit</Text>
                  </View>
                </View>
              </View>

              {/* Form */}
              <View style={styles.formSection}>
                <Text style={styles.formLabel}>Message to {skill.author}</Text>
                <TextInput
                  style={styles.textArea}
                  placeholder="Hi! I'd like to learn about this topic. When would you be available?"
                  placeholderTextColor="#9CA3AF"
                  multiline
                  numberOfLines={4}
                  value={message}
                  onChangeText={setMessage}
                  textAlignVertical="top"
                />

                <Text style={styles.formLabel}>Preferred Time (Optional)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., Weekday evenings, Weekend mornings"
                  placeholderTextColor="#9CA3AF"
                  value={preferredTime}
                  onChangeText={setPreferredTime}
                />

                <View style={styles.infoBox}>
                  <Text style={styles.infoText}>
                    💡 This will send a connection request to {skill.author}. They'll receive a notification and can accept or suggest alternative times.
                  </Text>
                </View>
              </View>

              {/* Actions */}
              <View style={styles.modalActions}>
                <TouchableOpacity 
                  style={styles.cancelButton}
                  onPress={() => setShowContactModal(false)}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.sendButton}
                  onPress={handleSendRequest}
                >
                  <Send color="#FFFFFF" size={18} />
                  <Text style={styles.sendButtonText}>Send Request</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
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

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    flex: 1,
  },
  closeButton: {
    padding: 4,
  },
  modalSkillInfo: {
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  modalSkillTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  modalSkillMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  modalMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  modalMetaText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  formSection: {
    marginBottom: 20,
  },
  formLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  textArea: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#111827',
    minHeight: 100,
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#111827',
    marginBottom: 16,
  },
  infoBox: {
    backgroundColor: '#EFF6FF',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#3B82F6',
  },
  infoText: {
    fontSize: 13,
    color: '#1E40AF',
    lineHeight: 18,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#6B7280',
  },
  sendButton: {
    flex: 1,
    backgroundColor: '#3B82F6',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  sendButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});