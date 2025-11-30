import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '@/constants/theme';

const GOALS = [
  { id: 'lose_weight', label: 'Lose Weight' },
  { id: 'build_muscle', label: 'Build Muscle' },
  { id: 'gain_strength', label: 'Gain Strength' },
  { id: 'improve_endurance', label: 'Improve Endurance' },
  { id: 'general_fitness', label: 'General Fitness' },
  { id: 'athletic_performance', label: 'Athletic Performance' },
];

const EXPERIENCE_LEVELS = [
  { id: 'beginner', label: 'Beginner', description: 'New to weightlifting' },
  { id: 'intermediate', label: 'Intermediate', description: '6-12 months experience' },
  { id: 'advanced', label: 'Advanced', description: '1-3 years experience' },
  { id: 'expert', label: 'Expert', description: '3+ years experience' },
];

const WORKOUT_FREQUENCY = [
  { id: 2, label: '2 days/week' },
  { id: 3, label: '3 days/week' },
  { id: 4, label: '4 days/week' },
  { id: 5, label: '5 days/week' },
  { id: 6, label: '6 days/week' },
];

export default function GoalsPreferencesScreen() {
  const router = useRouter();
  const [selectedGoal, setSelectedGoal] = useState<string>('build_muscle');
  const [experienceLevel, setExperienceLevel] = useState<string>('intermediate');
  const [workoutFrequency, setWorkoutFrequency] = useState<number>(4);
  const [targetWeight, setTargetWeight] = useState('70');

  const handleSave = () => {
    // TODO: Save goals and preferences
    router.back();
  };

  return (
    <Screen safeArea>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color={Colors.black} />
          </TouchableOpacity>
          <Text style={styles.title}>Goals & Preferences</Text>
          <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Primary Goal</Text>
            <View style={styles.chipsContainer}>
              {GOALS.map((goal) => (
                <Chip
                  key={goal.id}
                  label={goal.label}
                  selected={selectedGoal === goal.id}
                  onPress={() => setSelectedGoal(goal.id)}
                  style={styles.chip}
                />
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Target Weight (Optional)</Text>
            <Input
              value={targetWeight}
              onChangeText={setTargetWeight}
              placeholder="70"
              keyboardType="numeric"
              rightIcon={<Text style={styles.unitText}>kg</Text>}
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Experience Level</Text>
            {EXPERIENCE_LEVELS.map((level) => (
              <Card
                key={level.id}
                variant="outlined"
                onPress={() => setExperienceLevel(level.id)}
                style={[
                  styles.levelCard,
                  experienceLevel === level.id && styles.selectedCard,
                ]}
              >
                <View style={styles.levelContent}>
                  <Text
                    style={[
                      styles.levelLabel,
                      experienceLevel === level.id && styles.selectedText,
                    ]}
                  >
                    {level.label}
                  </Text>
                  <Text style={styles.levelDescription}>{level.description}</Text>
                </View>
              </Card>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Weekly Workout Goal</Text>
            <View style={styles.chipsContainer}>
              {WORKOUT_FREQUENCY.map((freq) => (
                <Chip
                  key={freq.id}
                  label={freq.label}
                  selected={workoutFrequency === freq.id}
                  onPress={() => setWorkoutFrequency(freq.id)}
                  style={styles.chip}
                />
              ))}
            </View>
          </View>
        </ScrollView>

        {/* Bottom Actions */}
        <View style={styles.bottomActions}>
          <Button title="Save Changes" onPress={handleSave} fullWidth />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  },
  backButton: {
    padding: Spacing.sm,
  },
  title: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
  },
  saveButton: {
    padding: Spacing.sm,
  },
  saveText: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
  },
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing['2xl'],
  },
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
    marginBottom: Spacing.md,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  chip: {
    marginRight: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  unitText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
  levelCard: {
    marginBottom: Spacing.sm,
  },
  selectedCard: {
    borderColor: Colors.black,
    borderWidth: 2,
    backgroundColor: Colors.surface,
  },
  levelContent: {
    paddingVertical: Spacing.xs,
  },
  levelLabel: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.text.primary,
    marginBottom: 2,
  },
  levelDescription: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
  selectedText: {
    color: Colors.black,
  },
  bottomActions: {
    padding: Spacing.xl,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.white,
  },
});

