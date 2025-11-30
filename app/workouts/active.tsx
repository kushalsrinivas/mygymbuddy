import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Divider } from '@/components/ui/Divider';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '@/constants/theme';

export default function ActiveWorkoutScreen() {
  const router = useRouter();
  const [exercises, setExercises] = useState([
    {
      id: '1',
      name: 'Bench Press',
      sets: [
        { id: '1', weight: 80, reps: 10, completed: true },
        { id: '2', weight: 85, reps: 8, completed: true },
        { id: '3', weight: 90, reps: 6, completed: false },
      ],
    },
    {
      id: '2',
      name: 'Incline Dumbbell Press',
      sets: [
        { id: '1', weight: 30, reps: 12, completed: false },
        { id: '2', weight: 30, reps: 12, completed: false },
      ],
    },
  ]);
  const [duration, setDuration] = useState('25:30');

  const handleFinishWorkout = () => {
    // TODO: Save workout data
    router.push('/workouts/summary');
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
          <View style={styles.headerCenter}>
            <Text style={styles.workoutName}>Upper Body Power</Text>
            <Text style={styles.duration}>{duration}</Text>
          </View>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="ellipsis-horizontal" size={24} color={Colors.black} />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Exercises */}
          {exercises.map((exercise, exerciseIndex) => (
            <View key={exercise.id} style={styles.exerciseSection}>
              <View style={styles.exerciseHeader}>
                <Text style={styles.exerciseName}>{exercise.name}</Text>
                <TouchableOpacity>
                  <Ionicons
                    name="swap-horizontal"
                    size={20}
                    color={Colors.text.secondary}
                  />
                </TouchableOpacity>
              </View>

              <Card variant="outlined">
                {/* Table Header */}
                <View style={styles.tableHeader}>
                  <Text style={[styles.tableHeaderText, styles.setColumn]}>
                    SET
                  </Text>
                  <Text style={[styles.tableHeaderText, styles.dataColumn]}>
                    KG
                  </Text>
                  <Text style={[styles.tableHeaderText, styles.dataColumn]}>
                    REPS
                  </Text>
                  <View style={styles.checkColumn} />
                </View>

                <Divider />

                {/* Sets */}
                {exercise.sets.map((set, setIndex) => (
                  <React.Fragment key={set.id}>
                    <View
                      style={[
                        styles.setRow,
                        set.completed && styles.completedRow,
                      ]}
                    >
                      <Text style={[styles.setText, styles.setColumn]}>
                        {setIndex + 1}
                      </Text>
                      <TextInput
                        style={[styles.input, styles.dataColumn]}
                        value={set.weight.toString()}
                        keyboardType="numeric"
                        placeholder="0"
                      />
                      <TextInput
                        style={[styles.input, styles.dataColumn]}
                        value={set.reps.toString()}
                        keyboardType="numeric"
                        placeholder="0"
                      />
                      <TouchableOpacity style={styles.checkColumn}>
                        <Ionicons
                          name={
                            set.completed
                              ? 'checkmark-circle'
                              : 'ellipse-outline'
                          }
                          size={28}
                          color={set.completed ? Colors.black : Colors.gray[300]}
                        />
                      </TouchableOpacity>
                    </View>
                    {setIndex < exercise.sets.length - 1 && <Divider />}
                  </React.Fragment>
                ))}

                {/* Add Set Button */}
                <TouchableOpacity style={styles.addSetButton}>
                  <Ionicons name="add" size={20} color={Colors.text.secondary} />
                  <Text style={styles.addSetText}>Add Set</Text>
                </TouchableOpacity>
              </Card>
            </View>
          ))}

          {/* Add Exercise Button */}
          <Button
            title="Add Exercise"
            onPress={() => router.push('/workouts/exercises')}
            variant="outline"
            fullWidth
            style={styles.addExerciseButton}
          />
        </ScrollView>

        {/* Bottom Actions */}
        <View style={styles.bottomActions}>
          <Button
            title="Finish Workout"
            onPress={handleFinishWorkout}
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
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    padding: Spacing.xs,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  workoutName: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
  },
  duration: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  iconButton: {
    padding: Spacing.xs,
  },
  content: {
    flex: 1,
  },
  exerciseSection: {
    padding: Spacing.xl,
  },
  exerciseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  exerciseName: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
  },
  tableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  tableHeaderText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.text.tertiary,
    letterSpacing: 0.5,
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  completedRow: {
    opacity: 0.5,
  },
  setColumn: {
    width: 40,
    textAlign: 'center',
  },
  dataColumn: {
    flex: 1,
    textAlign: 'center',
  },
  checkColumn: {
    width: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  setText: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.black,
  },
  input: {
    fontSize: Typography.fontSize.base,
    color: Colors.black,
    textAlign: 'center',
    paddingVertical: Spacing.xs,
  },
  addSetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
  },
  addSetText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    marginLeft: Spacing.xs,
  },
  addExerciseButton: {
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  bottomActions: {
    padding: Spacing.xl,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.white,
  },
});

