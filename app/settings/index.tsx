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
import { Divider } from '@/components/ui/Divider';
import { Chip } from '@/components/ui/Chip';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '@/constants/theme';

export default function SettingsScreen() {
  const router = useRouter();
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lbs'>('kg');
  const [heightUnit, setHeightUnit] = useState<'cm' | 'ft'>('cm');
  const [notifications, setNotifications] = useState(true);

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
          <Text style={styles.title}>Settings</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Units */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Units</Text>
            
            <Card variant="outlined" style={styles.settingsCard}>
              <View style={styles.settingItem}>
                <Text style={styles.settingLabel}>Weight Unit</Text>
                <View style={styles.unitSelector}>
                  <Chip
                    label="kg"
                    selected={weightUnit === 'kg'}
                    onPress={() => setWeightUnit('kg')}
                    size="sm"
                    style={styles.unitChip}
                  />
                  <Chip
                    label="lbs"
                    selected={weightUnit === 'lbs'}
                    onPress={() => setWeightUnit('lbs')}
                    size="sm"
                    style={styles.unitChip}
                  />
                </View>
              </View>

              <Divider />

              <View style={styles.settingItem}>
                <Text style={styles.settingLabel}>Height Unit</Text>
                <View style={styles.unitSelector}>
                  <Chip
                    label="cm"
                    selected={heightUnit === 'cm'}
                    onPress={() => setHeightUnit('cm')}
                    size="sm"
                    style={styles.unitChip}
                  />
                  <Chip
                    label="ft"
                    selected={heightUnit === 'ft'}
                    onPress={() => setHeightUnit('ft')}
                    size="sm"
                    style={styles.unitChip}
                  />
                </View>
              </View>
            </Card>
          </View>

          {/* Notifications */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Notifications</Text>
            
            <Card variant="outlined" style={styles.settingsCard}>
              <View style={styles.settingItem}>
                <View>
                  <Text style={styles.settingLabel}>Push Notifications</Text>
                  <Text style={styles.settingDescription}>
                    Receive workout reminders and updates
                  </Text>
                </View>
                <Switch
                  value={notifications}
                  onValueChange={setNotifications}
                  trackColor={{ false: Colors.gray[300], true: Colors.black }}
                  thumbColor={Colors.white}
                />
              </View>
            </Card>
          </View>

          {/* Data & Privacy */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Data & Privacy</Text>
            
            <Card variant="outlined" style={styles.settingsCard}>
              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingLeft}>
                  <Ionicons name="cloud-download-outline" size={20} color={Colors.black} />
                  <Text style={styles.settingLabel}>Export Data</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
              </TouchableOpacity>

              <Divider />

              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingLeft}>
                  <Ionicons name="shield-checkmark-outline" size={20} color={Colors.black} />
                  <Text style={styles.settingLabel}>Privacy Policy</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
              </TouchableOpacity>

              <Divider />

              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingLeft}>
                  <Ionicons name="document-text-outline" size={20} color={Colors.black} />
                  <Text style={styles.settingLabel}>Terms of Service</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
              </TouchableOpacity>
            </Card>
          </View>

          {/* Support */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Support</Text>
            
            <Card variant="outlined" style={styles.settingsCard}>
              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingLeft}>
                  <Ionicons name="help-circle-outline" size={20} color={Colors.black} />
                  <Text style={styles.settingLabel}>Help Center</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
              </TouchableOpacity>

              <Divider />

              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingLeft}>
                  <Ionicons name="mail-outline" size={20} color={Colors.black} />
                  <Text style={styles.settingLabel}>Contact Us</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
              </TouchableOpacity>

              <Divider />

              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingLeft}>
                  <Ionicons name="star-outline" size={20} color={Colors.black} />
                  <Text style={styles.settingLabel}>Rate App</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
              </TouchableOpacity>
            </Card>
          </View>

          {/* Danger Zone */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Danger Zone</Text>
            
            <Card variant="outlined" style={styles.settingsCard}>
              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingLeft}>
                  <Ionicons name="trash-outline" size={20} color={Colors.black} />
                  <Text style={styles.settingLabel}>Clear All Data</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
              </TouchableOpacity>

              <Divider />

              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingLeft}>
                  <Ionicons name="close-circle-outline" size={20} color={Colors.black} />
                  <Text style={styles.settingLabel}>Delete Account</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
              </TouchableOpacity>
            </Card>
          </View>

          <View style={styles.footer}>
            <Text style={styles.version}>Version 1.0.0</Text>
            <Text style={styles.copyright}>© 2024 MyGymBuddy</Text>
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
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.text.secondary,
    marginBottom: Spacing.md,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  settingsCard: {
    padding: 0,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    minHeight: 56,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  settingLabel: {
    fontSize: Typography.fontSize.base,
    color: Colors.black,
  },
  settingDescription: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  unitSelector: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  unitChip: {
    minWidth: 60,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: Spacing['2xl'],
  },
  version: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.tertiary,
    marginBottom: 4,
  },
  copyright: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.tertiary,
  },
});

