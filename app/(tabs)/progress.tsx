import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Screen } from "@/components/ui/Screen";
import { Colors, Spacing, Typography } from "@/constants/theme";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function ProgressScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState("week");

  return (
    <Screen safeArea>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Progress</Text>
          <Text style={styles.subtitle}>Track your fitness journey</Text>
        </View>

        {/* Period Selector */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.periodContainer}
          contentContainerStyle={styles.periodContent}
        >
          <Chip
            label="Week"
            selected={selectedPeriod === "week"}
            onPress={() => setSelectedPeriod("week")}
            style={styles.periodChip}
          />
          <Chip
            label="Month"
            selected={selectedPeriod === "month"}
            onPress={() => setSelectedPeriod("month")}
            style={styles.periodChip}
          />
          <Chip
            label="3 Months"
            selected={selectedPeriod === "3months"}
            onPress={() => setSelectedPeriod("3months")}
            style={styles.periodChip}
          />
          <Chip
            label="Year"
            selected={selectedPeriod === "year"}
            onPress={() => setSelectedPeriod("year")}
            style={styles.periodChip}
          />
        </ScrollView>

        {/* Stats Overview */}
        <View style={styles.section}>
          <View style={styles.statsGrid}>
            <Card variant="outlined" style={styles.statCard}>
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Workouts</Text>
              <Text style={styles.statChange}>+3 from last week</Text>
            </Card>
            <Card variant="outlined" style={styles.statCard}>
              <Text style={styles.statValue}>8.5h</Text>
              <Text style={styles.statLabel}>Total Time</Text>
              <Text style={styles.statChange}>+1.2h from last week</Text>
            </Card>
          </View>

          <View style={styles.statsGrid}>
            <Card variant="outlined" style={styles.statCard}>
              <Text style={styles.statValue}>42.5k</Text>
              <Text style={styles.statLabel}>Volume (kg)</Text>
              <Text style={styles.statChange}>+8.2k from last week</Text>
            </Card>
            <Card variant="outlined" style={styles.statCard}>
              <Text style={styles.statValue}>7</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
              <Text style={styles.statChange}>Keep it up!</Text>
            </Card>
          </View>
        </View>

        {/* Weight Progress */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Body Weight</Text>
          <Card variant="outlined" style={styles.chartCard}>
            <View style={styles.weightHeader}>
              <View>
                <Text style={styles.currentWeight}>75.2 kg</Text>
                <Text style={styles.weightChange}>-1.5 kg this month</Text>
              </View>
            </View>
            {/* Placeholder for chart */}
            <View style={styles.chartPlaceholder}>
              <Text style={styles.chartText}>Weight Chart</Text>
            </View>
          </Card>
        </View>

        {/* Personal Records */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Records</Text>

          <Card variant="outlined" style={styles.prCard}>
            <View style={styles.prContent}>
              <View>
                <Text style={styles.prExercise}>Bench Press</Text>
                <Text style={styles.prValue}>95 kg × 5 reps</Text>
              </View>
              <Text style={styles.prDate}>3 days ago</Text>
            </View>
          </Card>

          <Card variant="outlined" style={styles.prCard}>
            <View style={styles.prContent}>
              <View>
                <Text style={styles.prExercise}>Squat</Text>
                <Text style={styles.prValue}>120 kg × 3 reps</Text>
              </View>
              <Text style={styles.prDate}>5 days ago</Text>
            </View>
          </Card>

          <Card variant="outlined" style={styles.prCard}>
            <View style={styles.prContent}>
              <View>
                <Text style={styles.prExercise}>Deadlift</Text>
                <Text style={styles.prValue}>140 kg × 1 rep</Text>
              </View>
              <Text style={styles.prDate}>1 week ago</Text>
            </View>
          </Card>
        </View>

        {/* Muscle Group Frequency */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Muscle Group Frequency</Text>

          <Card variant="outlined" style={styles.frequencyCard}>
            <View style={styles.frequencyItem}>
              <Text style={styles.muscleGroup}>Chest</Text>
              <View style={styles.frequencyBar}>
                <View style={[styles.frequencyFill, { width: "80%" }]} />
              </View>
              <Text style={styles.frequencyCount}>8</Text>
            </View>

            <View style={styles.frequencyItem}>
              <Text style={styles.muscleGroup}>Back</Text>
              <View style={styles.frequencyBar}>
                <View style={[styles.frequencyFill, { width: "90%" }]} />
              </View>
              <Text style={styles.frequencyCount}>9</Text>
            </View>

            <View style={styles.frequencyItem}>
              <Text style={styles.muscleGroup}>Legs</Text>
              <View style={styles.frequencyBar}>
                <View style={[styles.frequencyFill, { width: "70%" }]} />
              </View>
              <Text style={styles.frequencyCount}>7</Text>
            </View>

            <View style={styles.frequencyItem}>
              <Text style={styles.muscleGroup}>Shoulders</Text>
              <View style={styles.frequencyBar}>
                <View style={[styles.frequencyFill, { width: "60%" }]} />
              </View>
              <Text style={styles.frequencyCount}>6</Text>
            </View>

            <View style={styles.frequencyItem}>
              <Text style={styles.muscleGroup}>Arms</Text>
              <View style={styles.frequencyBar}>
                <View style={[styles.frequencyFill, { width: "75%" }]} />
              </View>
              <Text style={styles.frequencyCount}>7</Text>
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
    fontSize: Typography.fontSize["3xl"],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: Typography.fontSize.base,
    color: Colors.text.secondary,
  },
  periodContainer: {
    marginBottom: Spacing.lg,
  },
  periodContent: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
  },
  periodChip: {
    marginRight: Spacing.sm,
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
  statsGrid: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  statCard: {
    flex: 1,
    alignItems: "center",
    paddingVertical: Spacing.lg,
  },
  statValue: {
    fontSize: Typography.fontSize["2xl"],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    marginBottom: Spacing.xs,
  },
  statLabel: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    marginBottom: 4,
  },
  statChange: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.tertiary,
  },
  chartCard: {
    padding: Spacing.lg,
  },
  weightHeader: {
    marginBottom: Spacing.md,
  },
  currentWeight: {
    fontSize: Typography.fontSize["2xl"],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
  },
  weightChange: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    marginTop: 4,
  },
  chartPlaceholder: {
    height: 200,
    backgroundColor: Colors.surface,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  chartText: {
    fontSize: Typography.fontSize.base,
    color: Colors.text.tertiary,
  },
  prCard: {
    marginBottom: Spacing.sm,
  },
  prContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  prExercise: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
    marginBottom: 4,
  },
  prValue: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
  prDate: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.tertiary,
  },
  frequencyCard: {
    padding: Spacing.lg,
  },
  frequencyItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  muscleGroup: {
    width: 80,
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.black,
  },
  frequencyBar: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.gray[200],
    borderRadius: 4,
    marginHorizontal: Spacing.md,
    overflow: "hidden",
  },
  frequencyFill: {
    height: "100%",
    backgroundColor: Colors.black,
  },
  frequencyCount: {
    width: 24,
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
    textAlign: "right",
  },
});
