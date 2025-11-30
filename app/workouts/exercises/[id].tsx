import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { Divider } from '@/components/ui/Divider';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '@/constants/theme';
import { excercises } from '@/constants/excercise';

export default function ExerciseDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  
  const exercise = excercises.find((ex) => ex.id === id);

  if (!exercise) {
    return (
      <Screen safeArea>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Exercise not found</Text>
        </View>
      </Screen>
    );
  }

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
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="heart-outline" size={24} color={Colors.black} />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Exercise Name */}
          <View style={styles.titleSection}>
            <Text style={styles.exerciseName}>{exercise.name}</Text>
          </View>

          {/* Tags */}
          <View style={styles.tagsContainer}>
            <Chip label={exercise.level} size="sm" style={styles.chip} />
            <Chip label={exercise.category} size="sm" style={styles.chip} />
            {exercise.mechanic && (
              <Chip label={exercise.mechanic} size="sm" style={styles.chip} />
            )}
          </View>

          {/* Info Cards */}
          <View style={styles.infoGrid}>
            <Card variant="outlined" style={styles.infoCard}>
              <Text style={styles.infoLabel}>Equipment</Text>
              <Text style={styles.infoValue}>{exercise.equipment}</Text>
            </Card>
            <Card variant="outlined" style={styles.infoCard}>
              <Text style={styles.infoLabel}>Force</Text>
              <Text style={styles.infoValue}>{exercise.force || 'N/A'}</Text>
            </Card>
          </View>

          {/* Muscles */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Primary Muscles</Text>
            <Card variant="outlined">
              <Text style={styles.muscleText}>
                {exercise.primaryMuscles.join(', ')}
              </Text>
            </Card>
          </View>

          {exercise.secondaryMuscles.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Secondary Muscles</Text>
              <Card variant="outlined">
                <Text style={styles.muscleText}>
                  {exercise.secondaryMuscles.join(', ')}
                </Text>
              </Card>
            </View>
          )}

          {/* Instructions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Instructions</Text>
            <Card variant="outlined">
              {exercise.instructions.map((instruction, index) => (
                <View key={index} style={styles.instructionItem}>
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.instructionText}>{instruction}</Text>
                </View>
              ))}
            </Card>
          </View>
        </ScrollView>

        {/* Bottom Actions */}
        <View style={styles.bottomActions}>
          <Button
            title="Add to Workout"
            onPress={() => router.back()}
            fullWidth
          />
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
  headerRight: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  iconButton: {
    padding: Spacing.sm,
  },
  content: {
    flex: 1,
  },
  titleSection: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.md,
  },
  exerciseName: {
    fontSize: Typography.fontSize['3xl'],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  chip: {
    marginRight: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  infoGrid: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.xl,
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  infoCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  infoLabel: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
    textTransform: 'capitalize',
  },
  section: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
    marginBottom: Spacing.md,
  },
  muscleText: {
    fontSize: Typography.fontSize.base,
    color: Colors.text.primary,
    textTransform: 'capitalize',
  },
  instructionItem: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  stepNumberText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.white,
  },
  instructionText: {
    flex: 1,
    fontSize: Typography.fontSize.base,
    color: Colors.text.primary,
    lineHeight: Typography.lineHeight.relaxed * Typography.fontSize.base,
  },
  bottomActions: {
    padding: Spacing.xl,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.white,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    fontSize: Typography.fontSize.lg,
    color: Colors.text.secondary,
  },
});

