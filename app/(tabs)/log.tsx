import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '@/constants/theme';

const LOG_OPTIONS = [
  {
    id: 'workout',
    title: 'Log Workout',
    description: 'Record your training session',
    icon: 'barbell-outline',
    route: '/workouts/active',
  },
  {
    id: 'weight',
    title: 'Log Weight',
    description: 'Track your body weight',
    icon: 'scale-outline',
    route: '/log/weight',
  },
  {
    id: 'measurements',
    title: 'Body Measurements',
    description: 'Track body measurements',
    icon: 'body-outline',
    route: '/log/measurements',
  },
];

export default function LogScreen() {
  const router = useRouter();

  return (
    <Screen safeArea>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Quick Log</Text>
          <Text style={styles.subtitle}>What would you like to track?</Text>
        </View>

        {/* Log Options */}
        <View style={styles.optionsContainer}>
          {LOG_OPTIONS.map((option) => (
            <Card
              key={option.id}
              variant="outlined"
              onPress={() => router.push(option.route as any)}
              style={styles.optionCard}
            >
              <View style={styles.iconContainer}>
                <Ionicons
                  name={option.icon as any}
                  size={32}
                  color={Colors.black}
                />
              </View>
              <View style={styles.optionContent}>
                <Text style={styles.optionTitle}>{option.title}</Text>
                <Text style={styles.optionDescription}>{option.description}</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={Colors.gray[400]}
              />
            </Card>
          ))}
        </View>

        {/* Recent Logs */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Logs</Text>
          
          <Card variant="outlined" style={styles.logCard}>
            <View style={styles.logHeader}>
              <Ionicons name="barbell" size={20} color={Colors.black} />
              <View style={styles.logInfo}>
                <Text style={styles.logTitle}>Upper Body Power</Text>
                <Text style={styles.logTime}>Today, 8:30 AM</Text>
              </View>
            </View>
          </Card>

          <Card variant="outlined" style={styles.logCard}>
            <View style={styles.logHeader}>
              <Ionicons name="scale" size={20} color={Colors.black} />
              <View style={styles.logInfo}>
                <Text style={styles.logTitle}>Weight: 75.2 kg</Text>
                <Text style={styles.logTime}>Today, 7:00 AM</Text>
              </View>
            </View>
          </Card>

          <Card variant="outlined" style={styles.logCard}>
            <View style={styles.logHeader}>
              <Ionicons name="barbell" size={20} color={Colors.black} />
              <View style={styles.logInfo}>
                <Text style={styles.logTitle}>Leg Day</Text>
                <Text style={styles.logTime}>Yesterday, 6:00 PM</Text>
              </View>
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
    padding: Spacing.xl,
    paddingBottom: Spacing.lg,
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
  optionsContainer: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
    paddingVertical: Spacing.md,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
    marginBottom: 2,
  },
  optionDescription: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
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
  logCard: {
    marginBottom: Spacing.sm,
  },
  logHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logInfo: {
    marginLeft: Spacing.md,
  },
  logTitle: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.black,
    marginBottom: 2,
  },
  logTime: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
});

