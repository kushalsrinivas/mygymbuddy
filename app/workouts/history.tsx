import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '@/constants/theme';

const WORKOUT_HISTORY = [
  {
    id: '1',
    name: 'Upper Body Power',
    date: 'Today, 8:30 AM',
    duration: '45 min',
    exercises: 5,
    volume: 2450,
  },
  {
    id: '2',
    name: 'Leg Day',
    date: 'Yesterday, 6:00 PM',
    duration: '52 min',
    exercises: 6,
    volume: 3200,
  },
  {
    id: '3',
    name: 'Push Day',
    date: '2 days ago, 9:00 AM',
    duration: '40 min',
    exercises: 5,
    volume: 2100,
  },
  {
    id: '4',
    name: 'Pull Day',
    date: '3 days ago, 7:30 PM',
    duration: '48 min',
    exercises: 5,
    volume: 2800,
  },
];

export default function WorkoutHistoryScreen() {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState('all');

  const renderWorkout = ({ item }: { item: typeof WORKOUT_HISTORY[0] }) => (
    <Card
      variant="outlined"
      onPress={() => router.push(`/workouts/session/${item.id}`)}
      style={styles.workoutCard}
    >
      <View style={styles.workoutHeader}>
        <Text style={styles.workoutName}>{item.name}</Text>
        <Text style={styles.workoutDate}>{item.date}</Text>
      </View>
      <View style={styles.workoutStats}>
        <View style={styles.statItem}>
          <Ionicons name="time-outline" size={16} color={Colors.text.secondary} />
          <Text style={styles.statText}>{item.duration}</Text>
        </View>
        <View style={styles.statItem}>
          <Ionicons name="barbell-outline" size={16} color={Colors.text.secondary} />
          <Text style={styles.statText}>{item.exercises} exercises</Text>
        </View>
        <View style={styles.statItem}>
          <Ionicons name="fitness-outline" size={16} color={Colors.text.secondary} />
          <Text style={styles.statText}>{item.volume.toLocaleString()} kg</Text>
        </View>
      </View>
    </Card>
  );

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
          <Text style={styles.title}>Workout History</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Filters */}
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={['all', 'this week', 'this month', 'this year']}
          renderItem={({ item }) => (
            <Chip
              label={item.charAt(0).toUpperCase() + item.slice(1)}
              selected={selectedFilter === item}
              onPress={() => setSelectedFilter(item)}
              style={styles.filterChip}
            />
          )}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.filterContainer}
          style={styles.filterList}
        />

        {/* Workout List */}
        <FlatList
          data={WORKOUT_HISTORY}
          renderItem={renderWorkout}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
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
  placeholder: {
    width: 40,
  },
  filterList: {
    marginVertical: Spacing.md,
  },
  filterContainer: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
  },
  filterChip: {
    marginRight: Spacing.sm,
  },
  listContainer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  workoutCard: {
    marginBottom: Spacing.sm,
  },
  workoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  workoutName: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
  },
  workoutDate: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.tertiary,
  },
  workoutStats: {
    flexDirection: 'row',
    gap: Spacing.lg,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  statText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
});

