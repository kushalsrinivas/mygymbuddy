import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '@/constants/theme';
import { excercises } from '@/constants/excercise';

const MUSCLE_GROUPS = [
  'all',
  'chest',
  'back',
  'legs',
  'shoulders',
  'arms',
  'core',
];

export default function ExercisesScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMuscle, setSelectedMuscle] = useState('all');

  const filteredExercises = useMemo(() => {
    return excercises.filter((exercise) => {
      const matchesSearch = exercise.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      
      const matchesMuscle =
        selectedMuscle === 'all' ||
        exercise.primaryMuscles.some((muscle) =>
          muscle.toLowerCase().includes(selectedMuscle.toLowerCase())
        );

      return matchesSearch && matchesMuscle;
    });
  }, [searchQuery, selectedMuscle]);

  const renderExercise = ({ item }: { item: typeof excercises[0] }) => (
    <Card
      variant="outlined"
      onPress={() => router.push(`/workouts/exercises/${item.id}`)}
      style={styles.exerciseCard}
    >
      <View style={styles.exerciseContent}>
        <View style={styles.exerciseInfo}>
          <Text style={styles.exerciseName}>{item.name}</Text>
          <View style={styles.exerciseMeta}>
            <Text style={styles.muscleTag}>
              {item.primaryMuscles.join(', ')}
            </Text>
            <Text style={styles.levelTag}>• {item.level}</Text>
          </View>
          <Text style={styles.equipmentTag}>{item.equipment}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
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
          <Text style={styles.title}>Exercise Library</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Input
            placeholder="Search exercises..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            leftIcon={<Ionicons name="search" size={20} color={Colors.gray[400]} />}
            containerStyle={styles.searchInput}
          />
        </View>

        {/* Muscle Group Filter */}
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={MUSCLE_GROUPS}
          renderItem={({ item }) => (
            <Chip
              label={item.charAt(0).toUpperCase() + item.slice(1)}
              selected={selectedMuscle === item}
              onPress={() => setSelectedMuscle(item)}
              style={styles.filterChip}
            />
          )}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.filterContainer}
          style={styles.filterList}
        />

        {/* Exercise List */}
        <FlatList
          data={filteredExercises}
          renderItem={renderExercise}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No exercises found</Text>
            </View>
          }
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
  searchContainer: {
    paddingHorizontal: Spacing.xl,
  },
  searchInput: {
    marginBottom: 0,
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
  exerciseCard: {
    marginBottom: Spacing.sm,
  },
  exerciseContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
    marginBottom: 4,
  },
  exerciseMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  muscleTag: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    textTransform: 'capitalize',
  },
  levelTag: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.tertiary,
    marginLeft: Spacing.xs,
    textTransform: 'capitalize',
  },
  equipmentTag: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.tertiary,
    textTransform: 'capitalize',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing['3xl'],
  },
  emptyText: {
    fontSize: Typography.fontSize.base,
    color: Colors.text.secondary,
  },
});

