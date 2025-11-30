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
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '@/constants/theme';

export default function CreateWorkoutScreen() {
  const router = useRouter();
  const [workoutName, setWorkoutName] = useState('');
  const [description, setDescription] = useState('');
  const [exercises, setExercises] = useState<any[]>([]);

  const handleSave = () => {
    // TODO: Save workout template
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
            <Ionicons name="close" size={28} color={Colors.black} />
          </TouchableOpacity>
          <Text style={styles.title}>Create Workout</Text>
          <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.section}>
            <Input
              label="Workout Name"
              value={workoutName}
              onChangeText={setWorkoutName}
              placeholder="e.g., Upper Body Power"
            />

            <Input
              label="Description (Optional)"
              value={description}
              onChangeText={setDescription}
              placeholder="Brief description of this workout"
              multiline
              numberOfLines={3}
              style={styles.descriptionInput}
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Exercises</Text>
            
            {exercises.length === 0 ? (
              <Card variant="outlined" style={styles.emptyCard}>
                <Ionicons
                  name="barbell-outline"
                  size={48}
                  color={Colors.gray[300]}
                />
                <Text style={styles.emptyText}>No exercises added yet</Text>
                <Text style={styles.emptySubtext}>
                  Tap the button below to add exercises
                </Text>
              </Card>
            ) : (
              exercises.map((exercise, index) => (
                <Card key={index} variant="outlined" style={styles.exerciseCard}>
                  <View style={styles.exerciseContent}>
                    <View style={styles.exerciseInfo}>
                      <Text style={styles.exerciseName}>{exercise.name}</Text>
                      <Text style={styles.exerciseSets}>
                        {exercise.sets} sets
                      </Text>
                    </View>
                    <TouchableOpacity>
                      <Ionicons
                        name="close-circle-outline"
                        size={24}
                        color={Colors.gray[400]}
                      />
                    </TouchableOpacity>
                  </View>
                </Card>
              ))
            )}

            <Button
              title="Add Exercise"
              onPress={() => router.push('/workouts/exercises')}
              variant="outline"
              fullWidth
            />
          </View>
        </ScrollView>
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
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    padding: Spacing.xs,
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
    marginBottom: Spacing.xl,
  },
  descriptionInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
    marginBottom: Spacing.md,
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: Spacing['3xl'],
    marginBottom: Spacing.md,
  },
  emptyText: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.text.secondary,
    marginTop: Spacing.md,
  },
  emptySubtext: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.tertiary,
    marginTop: Spacing.xs,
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
  exerciseSets: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
});

