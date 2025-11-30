import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { Card } from '@/components/ui/Card';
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

export default function GoalsSetupScreen() {
  const router = useRouter();
  const [selectedGoal, setSelectedGoal] = useState<string>('');
  const [experienceLevel, setExperienceLevel] = useState<string>('');
  const [workoutFrequency, setWorkoutFrequency] = useState<number>(0);

  const handleFinish = () => {
    // TODO: Save goals and preferences
    router.replace('/(tabs)');
  };

  return (
    <Screen scrollable safeArea>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.progress}>2 of 2</Text>
          <Text style={styles.title}>Set your goals</Text>
          <Text style={styles.subtitle}>
            We'll help you track progress toward your fitness goals
          </Text>
        </View>

        <View style={styles.content}>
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
        </View>

        <View style={styles.footer}>
          <Button title="Get Started" onPress={handleFinish} fullWidth />
          <TouchableOpacity
            onPress={handleFinish}
            style={styles.skipButton}
          >
            <Text style={styles.skipText}>Skip for now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.xl,
  },
  header: {
    marginBottom: Spacing.xl,
  },
  progress: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.tertiary,
    marginBottom: Spacing.sm,
  },
  title: {
    fontSize: Typography.fontSize['3xl'],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: Typography.fontSize.base,
    color: Colors.text.secondary,
  },
  content: {
    flex: 1,
  },
  section: {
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
  footer: {
    paddingTop: Spacing.lg,
  },
  skipButton: {
    alignSelf: 'center',
    marginTop: Spacing.md,
    padding: Spacing.sm,
  },
  skipText: {
    fontSize: Typography.fontSize.base,
    color: Colors.text.secondary,
  },
});

