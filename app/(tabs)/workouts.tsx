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
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '@/constants/theme';

const WORKOUT_TEMPLATES = [
  {
    id: '1',
    name: 'Upper Body Power',
    exercises: 5,
    duration: '45 min',
    lastPerformed: '2 days ago',
  },
  {
    id: '2',
    name: 'Leg Day',
    exercises: 6,
    duration: '50 min',
    lastPerformed: '3 days ago',
  },
  {
    id: '3',
    name: 'Push Day',
    exercises: 5,
    duration: '40 min',
    lastPerformed: '5 days ago',
  },
  {
    id: '4',
    name: 'Pull Day',
    exercises: 5,
    duration: '40 min',
    lastPerformed: '6 days ago',
  },
];

export default function WorkoutsScreen() {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState('all');

  return (
    <Screen safeArea>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Workouts</Text>
          <TouchableOpacity
            onPress={() => router.push('/workouts/create')}
            style={styles.addButton}
          >
            <Ionicons name="add" size={24} color={Colors.black} />
          </TouchableOpacity>
        </View>

        {/* Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filtersContainer}
          contentContainerStyle={styles.filtersContent}
        >
          <Chip
            label="All"
            selected={selectedFilter === 'all'}
            onPress={() => setSelectedFilter('all')}
            style={styles.filterChip}
          />
          <Chip
            label="Upper Body"
            selected={selectedFilter === 'upper'}
            onPress={() => setSelectedFilter('upper')}
            style={styles.filterChip}
          />
          <Chip
            label="Lower Body"
            selected={selectedFilter === 'lower'}
            onPress={() => setSelectedFilter('lower')}
            style={styles.filterChip}
          />
          <Chip
            label="Full Body"
            selected={selectedFilter === 'full'}
            onPress={() => setSelectedFilter('full')}
            style={styles.filterChip}
          />
        </ScrollView>

        {/* Quick Start */}
        <View style={styles.section}>
          <Button
            title="Start Empty Workout"
            onPress={() => router.push('/workouts/active')}
            variant="primary"
            fullWidth
            style={styles.startButton}
          />
        </View>

        {/* My Workouts */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Workouts</Text>
            <TouchableOpacity onPress={() => router.push('/workouts/history')}>
              <Text style={styles.seeAll}>History</Text>
            </TouchableOpacity>
          </View>

          {WORKOUT_TEMPLATES.map((workout) => (
            <Card
              key={workout.id}
              variant="outlined"
              onPress={() => router.push(`/workouts/${workout.id}`)}
              style={styles.workoutCard}
            >
              <View style={styles.workoutContent}>
                <View style={styles.workoutInfo}>
                  <Text style={styles.workoutName}>{workout.name}</Text>
                  <Text style={styles.workoutDetails}>
                    {workout.exercises} exercises • {workout.duration}
                  </Text>
                  <Text style={styles.workoutLast}>
                    Last: {workout.lastPerformed}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.startIconButton}
                  onPress={() => router.push('/workouts/active')}
                >
                  <Ionicons
                    name="play-circle"
                    size={40}
                    color={Colors.black}
                  />
                </TouchableOpacity>
              </View>
            </Card>
          ))}
        </View>

        {/* Exercise Library */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Exercise Library</Text>
          </View>
          <Button
            title="Browse All Exercises"
            onPress={() => router.push('/workouts/exercises')}
            variant="outline"
            fullWidth
          />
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
  title: {
    fontSize: Typography.fontSize['3xl'],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
  },
  addButton: {
    padding: Spacing.sm,
  },
  filtersContainer: {
    marginBottom: Spacing.lg,
  },
  filtersContent: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
  },
  filterChip: {
    marginRight: Spacing.sm,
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
  startButton: {
    marginBottom: Spacing.sm,
  },
  workoutCard: {
    marginBottom: Spacing.sm,
  },
  workoutContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  workoutInfo: {
    flex: 1,
  },
  workoutName: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
    marginBottom: 4,
  },
  workoutDetails: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    marginBottom: 2,
  },
  workoutLast: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.tertiary,
  },
  startIconButton: {
    padding: Spacing.xs,
  },
});

