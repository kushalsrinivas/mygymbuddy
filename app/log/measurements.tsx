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
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '@/constants/theme';

const MEASUREMENTS = [
  { id: 'chest', label: 'Chest', unit: 'cm' },
  { id: 'waist', label: 'Waist', unit: 'cm' },
  { id: 'hips', label: 'Hips', unit: 'cm' },
  { id: 'biceps', label: 'Biceps', unit: 'cm' },
  { id: 'thighs', label: 'Thighs', unit: 'cm' },
  { id: 'calves', label: 'Calves', unit: 'cm' },
  { id: 'shoulders', label: 'Shoulders', unit: 'cm' },
  { id: 'neck', label: 'Neck', unit: 'cm' },
  { id: 'bodyFat', label: 'Body Fat', unit: '%' },
];

export default function LogMeasurementsScreen() {
  const router = useRouter();
  const [measurements, setMeasurements] = useState<Record<string, string>>({});
  const [date, setDate] = useState(new Date().toLocaleDateString());
  const [notes, setNotes] = useState('');

  const handleMeasurementChange = (id: string, value: string) => {
    setMeasurements((prev) => ({ ...prev, [id]: value }));
  };

  const handleSave = () => {
    // TODO: Save measurements data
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
          <Text style={styles.title}>Body Measurements</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.section}>
            <Input
              label="Date"
              value={date}
              onChangeText={setDate}
              placeholder="Select date"
              rightIcon={
                <Ionicons name="calendar-outline" size={20} color={Colors.gray[400]} />
              }
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Measurements</Text>
            <Text style={styles.sectionSubtitle}>
              Leave blank for measurements you don't want to track
            </Text>

            <View style={styles.measurementsGrid}>
              {MEASUREMENTS.map((measurement) => (
                <View key={measurement.id} style={styles.measurementRow}>
                  <Input
                    label={measurement.label}
                    value={measurements[measurement.id] || ''}
                    onChangeText={(value) =>
                      handleMeasurementChange(measurement.id, value)
                    }
                    keyboardType="decimal-pad"
                    placeholder="0"
                    rightIcon={
                      <Text style={styles.unitLabel}>{measurement.unit}</Text>
                    }
                    containerStyle={styles.measurementInput}
                  />
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Input
              label="Notes (Optional)"
              value={notes}
              onChangeText={setNotes}
              placeholder="Add any notes about your measurements..."
              multiline
              numberOfLines={3}
              style={styles.notesInput}
            />
          </View>

          <View style={styles.section}>
            <View style={styles.infoBox}>
              <Ionicons name="information-circle-outline" size={20} color={Colors.text.secondary} />
              <Text style={styles.infoText}>
                Track your measurements consistently (e.g., same time of day,
                same conditions) for best results.
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* Bottom Actions */}
        <View style={styles.bottomActions}>
          <Button title="Save Measurements" onPress={handleSave} fullWidth />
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
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
    marginBottom: Spacing.xs,
  },
  sectionSubtitle: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    marginBottom: Spacing.lg,
  },
  measurementsGrid: {
    gap: Spacing.md,
  },
  measurementRow: {
    marginBottom: Spacing.xs,
  },
  measurementInput: {
    marginBottom: 0,
  },
  unitLabel: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
  notesInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  infoBox: {
    flexDirection: 'row',
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: 8,
    gap: Spacing.sm,
  },
  infoText: {
    flex: 1,
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    lineHeight: Typography.lineHeight.relaxed * Typography.fontSize.sm,
  },
  bottomActions: {
    padding: Spacing.xl,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.white,
  },
});

