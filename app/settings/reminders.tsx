import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Divider } from '@/components/ui/Divider';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '@/constants/theme';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

interface Reminder {
  id: string;
  title: string;
  time: string;
  days: string[];
  enabled: boolean;
}

export default function RemindersScreen() {
  const router = useRouter();
  const [reminders, setReminders] = useState<Reminder[]>([
    {
      id: '1',
      title: 'Morning Workout',
      time: '08:00',
      days: ['Mon', 'Wed', 'Fri'],
      enabled: true,
    },
    {
      id: '2',
      title: 'Evening Workout',
      time: '18:00',
      days: ['Tue', 'Thu'],
      enabled: true,
    },
  ]);

  const toggleReminder = (id: string) => {
    setReminders((prev) =>
      prev.map((reminder) =>
        reminder.id === id
          ? { ...reminder, enabled: !reminder.enabled }
          : reminder
      )
    );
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
          <Text style={styles.title}>Workout Reminders</Text>
          <TouchableOpacity style={styles.addButton}>
            <Ionicons name="add" size={24} color={Colors.black} />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.section}>
            <Text style={styles.description}>
              Set up reminders to help you stay consistent with your workout routine.
            </Text>
          </View>

          <View style={styles.section}>
            {reminders.length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons
                  name="notifications-outline"
                  size={64}
                  color={Colors.gray[300]}
                />
                <Text style={styles.emptyText}>No reminders set</Text>
                <Text style={styles.emptySubtext}>
                  Tap the + button to create your first reminder
                </Text>
              </View>
            ) : (
              reminders.map((reminder) => (
                <Card key={reminder.id} variant="outlined" style={styles.reminderCard}>
                  <View style={styles.reminderHeader}>
                    <View style={styles.reminderInfo}>
                      <Text style={styles.reminderTitle}>{reminder.title}</Text>
                      <Text style={styles.reminderTime}>{reminder.time}</Text>
                    </View>
                    <Switch
                      value={reminder.enabled}
                      onValueChange={() => toggleReminder(reminder.id)}
                      trackColor={{ false: Colors.gray[300], true: Colors.black }}
                      thumbColor={Colors.white}
                    />
                  </View>

                  <Divider style={styles.divider} />

                  <View style={styles.daysContainer}>
                    {DAYS.map((day) => (
                      <View
                        key={day}
                        style={[
                          styles.dayChip,
                          reminder.days.includes(day) && styles.dayChipActive,
                        ]}
                      >
                        <Text
                          style={[
                            styles.dayText,
                            reminder.days.includes(day) && styles.dayTextActive,
                          ]}
                        >
                          {day}
                        </Text>
                      </View>
                    ))}
                  </View>

                  <TouchableOpacity style={styles.editButton}>
                    <Ionicons name="create-outline" size={20} color={Colors.text.secondary} />
                    <Text style={styles.editText}>Edit</Text>
                  </TouchableOpacity>
                </Card>
              ))
            )}
          </View>

          {reminders.length > 0 && (
            <View style={styles.section}>
              <Button
                title="Add New Reminder"
                variant="outline"
                fullWidth
                onPress={() => {}}
              />
            </View>
          )}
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
  },
  backButton: {
    padding: Spacing.sm,
  },
  title: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
  },
  addButton: {
    padding: Spacing.sm,
  },
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  description: {
    fontSize: Typography.fontSize.base,
    color: Colors.text.secondary,
    lineHeight: Typography.lineHeight.relaxed * Typography.fontSize.base,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing['3xl'],
  },
  emptyText: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.text.secondary,
    marginTop: Spacing.md,
  },
  emptySubtext: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.tertiary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  reminderCard: {
    marginBottom: Spacing.md,
  },
  reminderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  reminderInfo: {
    flex: 1,
  },
  reminderTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
    marginBottom: 4,
  },
  reminderTime: {
    fontSize: Typography.fontSize.base,
    color: Colors.text.secondary,
  },
  divider: {
    marginVertical: Spacing.md,
  },
  daysContainer: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  dayChip: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.gray[200],
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayChipActive: {
    backgroundColor: Colors.black,
  },
  dayText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.text.secondary,
  },
  dayTextActive: {
    color: Colors.white,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.xs,
  },
  editText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
});

