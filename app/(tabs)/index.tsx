import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '@/constants/theme';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <Screen safeArea>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back</Text>
            <Text style={styles.name}>Ready to crush it?</Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push('/settings/reminders')}
            style={styles.notificationButton}
          >
            <Ionicons name="notifications-outline" size={24} color={Colors.black} />
          </TouchableOpacity>
        </View>

        {/* Current Streak */}
        <Card variant="elevated" style={styles.streakCard}>
          <View style={styles.streakContent}>
            <View>
              <Text style={styles.streakNumber}>7</Text>
              <Text style={styles.streakLabel}>Day Streak</Text>
            </View>
            <View style={styles.streakDivider} />
            <View>
              <Text style={styles.streakNumber}>12</Text>
              <Text style={styles.streakLabel}>Workouts</Text>
            </View>
            <View style={styles.streakDivider} />
            <View>
              <Text style={styles.streakNumber}>4.2k</Text>
              <Text style={styles.streakLabel}>Total kg</Text>
            </View>
          </View>
        </Card>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <Card
              variant="outlined"
              onPress={() => router.push('/workouts/start')}
              style={styles.actionCard}
            >
              <Ionicons name="play-circle-outline" size={32} color={Colors.black} />
              <Text style={styles.actionText}>Start Workout</Text>
            </Card>
            <Card
              variant="outlined"
              onPress={() => router.push('/log/weight')}
              style={styles.actionCard}
            >
              <Ionicons name="scale-outline" size={32} color={Colors.black} />
              <Text style={styles.actionText}>Log Weight</Text>
            </Card>
          </View>
        </View>

        {/* Recent Workouts */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Workouts</Text>
            <TouchableOpacity onPress={() => router.push('/workouts/history')}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <Card variant="outlined" style={styles.workoutCard}>
            <View style={styles.workoutHeader}>
              <Text style={styles.workoutName}>Upper Body Power</Text>
              <Text style={styles.workoutDate}>Today, 8:30 AM</Text>
            </View>
            <Text style={styles.workoutStats}>5 exercises • 45 min • 2,450 kg</Text>
          </Card>

          <Card variant="outlined" style={styles.workoutCard}>
            <View style={styles.workoutHeader}>
              <Text style={styles.workoutName}>Leg Day</Text>
              <Text style={styles.workoutDate}>Yesterday, 6:00 PM</Text>
            </View>
            <Text style={styles.workoutStats}>6 exercises • 52 min • 3,200 kg</Text>
          </Card>
        </View>

        {/* Today's Progress */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Goal</Text>
          <Card variant="outlined" style={styles.goalCard}>
            <View style={styles.goalHeader}>
              <Text style={styles.goalText}>Weekly Workout Goal</Text>
              <Text style={styles.goalProgress}>3 / 5</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '60%' }]} />
            </View>
          </Card>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  greeting: {
    fontSize: Typography.fontSize.base,
    color: Colors.text.secondary,
  },
  name: {
    fontSize: Typography.fontSize['2xl'],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    marginTop: 4,
  },
  notificationButton: {
    padding: Spacing.sm,
  },
  streakCard: {
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  streakContent: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  streakNumber: {
    fontSize: Typography.fontSize['3xl'],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    textAlign: 'center',
  },
  streakLabel: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginTop: 4,
  },
  streakDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.border,
  },
  section: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
  },
  seeAll: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
  actionsGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  actionCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  actionText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.black,
    marginTop: Spacing.sm,
  },
  workoutCard: {
    marginBottom: Spacing.sm,
  },
  workoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  workoutName: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
  },
  workoutDate: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.tertiary,
  },
  workoutStats: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
  goalCard: {
    padding: Spacing.lg,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  goalText: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.black,
  },
  goalProgress: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.gray[200],
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.black,
  },
});
