import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Divider } from '@/components/ui/Divider';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '@/constants/theme';

export default function WorkoutSummaryScreen() {
  const router = useRouter();

  const handleFinish = () => {
    router.replace('/(tabs)');
  };

  return (
    <Screen safeArea>
      <View style={styles.container}>
        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Success Icon */}
          <View style={styles.successIcon}>
            <Ionicons name="checkmark-circle" size={80} color={Colors.black} />
          </View>

          <Text style={styles.title}>Workout Complete!</Text>
          <Text style={styles.subtitle}>Great job on finishing your workout</Text>

          {/* Stats */}
          <Card variant="outlined" style={styles.statsCard}>
            <View style={styles.statRow}>
              <View style={styles.statItem}>
                <Ionicons name="time-outline" size={24} color={Colors.black} />
                <Text style={styles.statValue}>45 min</Text>
                <Text style={styles.statLabel}>Duration</Text>
              </View>
              <Divider vertical style={styles.divider} />
              <View style={styles.statItem}>
                <Ionicons name="barbell-outline" size={24} color={Colors.black} />
                <Text style={styles.statValue}>5</Text>
                <Text style={styles.statLabel}>Exercises</Text>
              </View>
              <Divider vertical style={styles.divider} />
              <View style={styles.statItem}>
                <Ionicons name="fitness-outline" size={24} color={Colors.black} />
                <Text style={styles.statValue}>2.5k</Text>
                <Text style={styles.statLabel}>Total kg</Text>
              </View>
            </View>
          </Card>

          {/* Workout Details */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Upper Body Power</Text>
            
            <Card variant="outlined" style={styles.exerciseCard}>
              <Text style={styles.exerciseName}>Bench Press</Text>
              <Text style={styles.exerciseDetail}>3 sets • 80-90 kg • 24 reps</Text>
            </Card>

            <Card variant="outlined" style={styles.exerciseCard}>
              <Text style={styles.exerciseName}>Incline Dumbbell Press</Text>
              <Text style={styles.exerciseDetail}>3 sets • 30 kg • 36 reps</Text>
            </Card>

            <Card variant="outlined" style={styles.exerciseCard}>
              <Text style={styles.exerciseName}>Cable Flyes</Text>
              <Text style={styles.exerciseDetail}>3 sets • 15 kg • 36 reps</Text>
            </Card>

            <Card variant="outlined" style={styles.exerciseCard}>
              <Text style={styles.exerciseName}>Overhead Press</Text>
              <Text style={styles.exerciseDetail}>3 sets • 50 kg • 27 reps</Text>
            </Card>

            <Card variant="outlined" style={styles.exerciseCard}>
              <Text style={styles.exerciseName}>Lateral Raises</Text>
              <Text style={styles.exerciseDetail}>3 sets • 10 kg • 36 reps</Text>
            </Card>
          </View>

          {/* Personal Records */}
          <View style={styles.section}>
            <Card variant="outlined" style={styles.prCard}>
              <View style={styles.prHeader}>
                <Ionicons name="trophy-outline" size={24} color={Colors.black} />
                <Text style={styles.prTitle}>New Personal Record!</Text>
              </View>
              <Text style={styles.prDetail}>Bench Press: 90 kg × 6 reps</Text>
            </Card>
          </View>
        </ScrollView>

        {/* Bottom Actions */}
        <View style={styles.bottomActions}>
          <Button title="Done" onPress={handleFinish} fullWidth />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.xl,
  },
  successIcon: {
    alignItems: 'center',
    marginVertical: Spacing.xl,
  },
  title: {
    fontSize: Typography.fontSize['3xl'],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: Typography.fontSize.base,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginBottom: Spacing['2xl'],
  },
  statsCard: {
    marginBottom: Spacing.xl,
  },
  statRow: {
    flexDirection: 'row',
    paddingVertical: Spacing.md,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: Typography.fontSize['2xl'],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    marginTop: Spacing.sm,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
  divider: {
    marginHorizontal: Spacing.md,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
    marginBottom: Spacing.md,
  },
  exerciseCard: {
    marginBottom: Spacing.sm,
  },
  exerciseName: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
    marginBottom: 4,
  },
  exerciseDetail: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
  prCard: {
    backgroundColor: Colors.surface,
  },
  prHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  prTitle: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
    marginLeft: Spacing.sm,
  },
  prDetail: {
    fontSize: Typography.fontSize.base,
    color: Colors.text.primary,
  },
  bottomActions: {
    padding: Spacing.xl,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.white,
  },
});

