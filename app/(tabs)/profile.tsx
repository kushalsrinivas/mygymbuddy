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
import { Divider } from '@/components/ui/Divider';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '@/constants/theme';

const MENU_ITEMS = [
  {
    id: 'edit-profile',
    title: 'Edit Profile',
    icon: 'person-outline',
    route: '/settings/edit-profile',
  },
  {
    id: 'goals',
    title: 'Goals & Preferences',
    icon: 'flag-outline',
    route: '/settings/goals',
  },
  {
    id: 'reminders',
    title: 'Workout Reminders',
    icon: 'notifications-outline',
    route: '/settings/reminders',
  },
  {
    id: 'settings',
    title: 'Settings',
    icon: 'settings-outline',
    route: '/settings',
  },
];

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <Screen safeArea>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>JD</Text>
          </View>
          <Text style={styles.name}>John Doe</Text>
          <Text style={styles.email}>john.doe@example.com</Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <Card variant="outlined" style={styles.statCard}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Workouts</Text>
            <Text style={styles.statPeriod}>This Week</Text>
          </Card>
          <Card variant="outlined" style={styles.statCard}>
            <Text style={styles.statValue}>42.5k</Text>
            <Text style={styles.statLabel}>Total kg</Text>
            <Text style={styles.statPeriod}>This Month</Text>
          </Card>
          <Card variant="outlined" style={styles.statCard}>
            <Text style={styles.statValue}>7</Text>
            <Text style={styles.statLabel}>Streak</Text>
            <Text style={styles.statPeriod}>Days</Text>
          </Card>
        </View>

        {/* Body Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Body Stats</Text>
          <Card variant="outlined">
            <View style={styles.bodyStatRow}>
              <View style={styles.bodyStat}>
                <Text style={styles.bodyStatLabel}>Weight</Text>
                <Text style={styles.bodyStatValue}>75.2 kg</Text>
              </View>
              <Divider vertical style={styles.verticalDivider} />
              <View style={styles.bodyStat}>
                <Text style={styles.bodyStatLabel}>Height</Text>
                <Text style={styles.bodyStatValue}>178 cm</Text>
              </View>
              <Divider vertical style={styles.verticalDivider} />
              <View style={styles.bodyStat}>
                <Text style={styles.bodyStatLabel}>BMI</Text>
                <Text style={styles.bodyStatValue}>23.7</Text>
              </View>
            </View>
          </Card>
        </View>

        {/* Menu */}
        <View style={styles.section}>
          <Card variant="outlined" style={styles.menuCard}>
            {MENU_ITEMS.map((item, index) => (
              <React.Fragment key={item.id}>
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => router.push(item.route as any)}
                >
                  <View style={styles.menuItemLeft}>
                    <Ionicons
                      name={item.icon as any}
                      size={22}
                      color={Colors.black}
                    />
                    <Text style={styles.menuItemText}>{item.title}</Text>
                  </View>
                  <Ionicons
                    name="chevron-forward"
                    size={20}
                    color={Colors.gray[400]}
                  />
                </TouchableOpacity>
                {index < MENU_ITEMS.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </Card>
        </View>

        {/* Logout */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.logoutButton}>
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.version}>Version 1.0.0</Text>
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
    alignItems: 'center',
    padding: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  avatarText: {
    fontSize: Typography.fontSize['2xl'],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.white,
  },
  name: {
    fontSize: Typography.fontSize['2xl'],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    marginBottom: Spacing.xs,
  },
  email: {
    fontSize: Typography.fontSize.base,
    color: Colors.text.secondary,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.xl,
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  statValue: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    marginBottom: 2,
  },
  statPeriod: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.tertiary,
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
  bodyStatRow: {
    flexDirection: 'row',
    paddingVertical: Spacing.md,
  },
  bodyStat: {
    flex: 1,
    alignItems: 'center',
  },
  bodyStatLabel: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    marginBottom: 4,
  },
  bodyStatValue: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
  },
  verticalDivider: {
    marginHorizontal: Spacing.md,
  },
  menuCard: {
    padding: 0,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemText: {
    fontSize: Typography.fontSize.base,
    color: Colors.black,
    marginLeft: Spacing.md,
  },
  logoutButton: {
    padding: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
  },
  logoutText: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.black,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  version: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.tertiary,
  },
});

