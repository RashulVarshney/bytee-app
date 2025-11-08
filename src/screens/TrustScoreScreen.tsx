import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Award, Star, TrendingUp, Shield } from 'lucide-react-native';
import { Screen } from '../types';

interface TrustScoreScreenProps {
  onNavigate: (screen: Screen) => void;
}

// TODO: Replace with your actual Gemini API key
const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY_HERE";
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

export const TrustScoreScreen: React.FC<TrustScoreScreenProps> = ({ onNavigate }) => {
  const [reviews, setReviews] = useState("");
  const [trustScore, setTrustScore] = useState<number | null>(null);
  const [analysis, setAnalysis] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculateScore = async () => {
    if (!reviews.trim()) {
      Alert.alert("No Reviews", "Please enter some reviews to calculate trust score.");
      return;
    }

    if (!GEMINI_API_KEY || GEMINI_API_KEY === "YOUR_GEMINI_API_KEY_HERE") {
      Alert.alert(
        "API Key Missing",
        "Please add your Gemini API key in TrustScoreScreen.tsx"
      );
      return;
    }

    setIsLoading(true);

    try {
      const systemPrompt = `You are a trust score analyzer for a peer-to-peer learning platform called bytee. 
Analyze the provided reviews and feedback about a user and calculate a trust score out of 5.

Consider the following factors:
- Quality and consistency of help provided
- Positive feedback from peers
- Reliability and punctuality
- Communication skills
- Expertise demonstrated
- Number of successful exchanges
- Negative feedback or complaints

Return ONLY a JSON object with this exact structure (no additional text):
{
  "score": <number between 0-5 with one decimal>,
  "analysis": "<brief 2-3 sentence explanation of the score>"
}`;

      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `${systemPrompt}\n\nReviews to analyze:\n${reviews}`
            }]
          }]
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `API error: ${response.status}`);
      }

      const data = await response.json();
      const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
      
      // Extract JSON from response
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error("Invalid response format");
      }

      const result = JSON.parse(jsonMatch[0]);
      setTrustScore(result.score);
      setAnalysis(result.analysis);

      Alert.alert("Success!", `Trust Score: ${result.score}/5`);
    } catch (error) {
      console.error("Error calculating trust score:", error);
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Failed to calculate trust score."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        <Award size={64} color="#FF6B35" />
        <Text style={styles.title}>
          Trust <Text style={styles.titleGradient}>Score</Text>
        </Text>
        <Text style={styles.subtitle}>
          Build your reputation through consistent contribution and quality help
        </Text>
      </View>

      {/* What is Trust Score */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>What is Trust Score?</Text>
        <Text style={styles.cardDescription}>
          Your Trust Score reflects your credibility and contribution to the bytee community. It's built through:
        </Text>
        <View style={styles.bulletList}>
          <View style={styles.bulletItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>Quality of help and mentorship provided</Text>
          </View>
          <View style={styles.bulletItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>Positive feedback from peers you've helped</Text>
          </View>
          <View style={styles.bulletItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>Consistency and reliability in commitments</Text>
          </View>
          <View style={styles.bulletItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>Active participation in community events</Text>
          </View>
        </View>
      </View>

      {/* Features Grid */}
      <View style={styles.featuresGrid}>
        <View style={styles.featureCard}>
          <Star size={32} color="#FF6B35" />
          <Text style={styles.featureTitle}>Earn Recognition</Text>
          <Text style={styles.featureDescription}>
            Higher trust scores unlock badges, special privileges, and increase your visibility.
          </Text>
        </View>

        <View style={styles.featureCard}>
          <TrendingUp size={32} color="#FF6B35" />
          <Text style={styles.featureTitle}>Track Progress</Text>
          <Text style={styles.featureDescription}>
            Monitor your score growth over time and see how your contributions impact the community.
          </Text>
        </View>

        <View style={styles.featureCard}>
          <Shield size={32} color="#FF6B35" />
          <Text style={styles.featureTitle}>Build Trust</Text>
          <Text style={styles.featureDescription}>
            A high trust score makes others more likely to seek your help and value your expertise.
          </Text>
        </View>
      </View>

      {/* Trust Score Calculator */}
      <View style={styles.calculatorCard}>
        <Text style={styles.calculatorTitle}>Check Trust Score</Text>
        <Text style={styles.calculatorSubtitle}>Enter reviews to calculate trust score using AI</Text>

        <Text style={styles.label}>User Reviews & Feedback</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Paste reviews and feedback about the user here..."
          value={reviews}
          onChangeText={setReviews}
          multiline
          numberOfLines={6}
          textAlignVertical="top"
        />
        <Text style={styles.hint}>Enter multiple reviews separated by line breaks</Text>

        <TouchableOpacity
          style={[styles.calculateButton, isLoading && styles.calculateButtonDisabled]}
          onPress={handleCalculateScore}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.calculateButtonText}>Calculate Trust Score</Text>
          )}
        </TouchableOpacity>

        {/* Results */}
        {trustScore !== null && (
          <View style={styles.resultsContainer}>
            <View style={styles.scoreCard}>
              <Text style={styles.scoreValue}>{trustScore.toFixed(1)}/5.0</Text>
              <View style={styles.starsContainer}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={20}
                    color={star <= Math.round(trustScore) ? "#FFD700" : "#E5E7EB"}
                    fill={star <= Math.round(trustScore) ? "#FFD700" : "transparent"}
                  />
                ))}
              </View>
            </View>

            {analysis && (
              <View style={styles.analysisCard}>
                <Text style={styles.analysisTitle}>Analysis</Text>
                <Text style={styles.analysisText}>{analysis}</Text>
              </View>
            )}
          </View>
        )}
      </View>

      {/* Trust Score Levels */}
      <View style={styles.levelsCard}>
        <Text style={styles.levelsTitle}>Trust Score Levels</Text>

        <View style={styles.levelItem}>
          <View style={styles.levelHeader}>
            <Text style={styles.levelName}>🌱 Newcomer</Text>
            <Text style={styles.levelRange}>0-1.5 score</Text>
          </View>
          <Text style={styles.levelDescription}>Just getting started on your journey</Text>
        </View>

        <View style={styles.levelItem}>
          <View style={styles.levelHeader}>
            <Text style={styles.levelName}>⭐ Contributor</Text>
            <Text style={styles.levelRange}>1.5-3.0 score</Text>
          </View>
          <Text style={styles.levelDescription}>Actively helping and building reputation</Text>
        </View>

        <View style={styles.levelItem}>
          <View style={styles.levelHeader}>
            <Text style={styles.levelName}>💎 Expert</Text>
            <Text style={styles.levelRange}>3.0-4.0 score</Text>
          </View>
          <Text style={styles.levelDescription}>Recognized authority in specific areas</Text>
        </View>

        <View style={styles.levelItem}>
          <View style={styles.levelHeader}>
            <Text style={styles.levelName}>👑 Community Leader</Text>
            <Text style={styles.levelRange}>4.0+ score</Text>
          </View>
          <Text style={styles.levelDescription}>Pillar of the bytee community</Text>
        </View>
      </View>

      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => onNavigate('Home')}
      >
        <Text style={styles.backButtonText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 100,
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
    marginBottom: 12,
    color: '#1A1A1A',
  },
  cardDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
    lineHeight: 20,
  },
  bulletList: {
    gap: 8,
  },
  bulletItem: {
    flexDirection: 'row',
    gap: 8,
  },
  bullet: {
    color: '#FF6B35',
    fontWeight: 'bold',
    fontSize: 16,
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  featuresGrid: {
    marginBottom: 16,
    gap: 12,
  },
  featureCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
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
  calculatorCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  calculatorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#1A1A1A',
  },
  calculatorSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#1A1A1A',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    minHeight: 120,
    backgroundColor: '#F9FAFB',
    color: '#1A1A1A',
  },
  hint: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    marginBottom: 16,
  },
  calculateButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  calculateButtonDisabled: {
    opacity: 0.6,
  },
  calculateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  resultsContainer: {
    marginTop: 24,
    gap: 16,
  },
  scoreCard: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
  },
  scoreValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  starsContainer: {
    flexDirection: 'row',
    gap: 4,
  },
  analysisCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  analysisTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#1A1A1A',
  },
  analysisText: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  levelsCard: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
  },
  levelsTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  levelItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  levelName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  levelRange: {
    fontSize: 12,
    color: '#FFFFFF',
  },
  levelDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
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