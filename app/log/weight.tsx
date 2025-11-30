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
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '@/constants/theme';

const RECENT_WEIGHTS = [
  { date: 'Today', weight: 75.2, change: -0.3 },
  { date: 'Yesterday', weight: 75.5, change: -0.2 },
  { date: '2 days ago', weight: 75.7, change: 0.1 },
  { date: '3 days ago', weight: 75.6, change: -0.4 },
];

export default function LogWeightScreen() {
  const router = useRouter();
  const [weight, setWeight] = useState('');
  const [date, setDate] = useState(new Date().toLocaleDateString());
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    // TODO: Save weight data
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
          <Text style={styles.title}>Log Weight</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Input Section */}
          <View style={styles.section}>
            <Card variant="outlined" style={styles.inputCard}>
              <Text style={styles.inputLabel}>Current Weight</Text>
              <View style={styles.weightInputContainer}>
                <Input
                  value={weight}
                  onChangeText={setWeight}
                  keyboardType="decimal-pad"
                  placeholder="0.0"
                  containerStyle={styles.weightInput}
                  style={styles.weightInputText}
                />
                <Text style={styles.unitText}>kg</Text>
              </View>
            </Card>
          </View>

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

            <Input
              label="Notes (Optional)"
              value={notes}
              onChangeText={setNotes}
              placeholder="Add any notes..."
              multiline
              numberOfLines={3}
              style={styles.notesInput}
            />
          </View>

          {/* Recent Weights */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recent Entries</Text>
            {RECENT_WEIGHTS.map((entry, index) => (
              <Card key={index} variant="outlined" style={styles.entryCard}>
                <View style={styles.entryContent}>
                  <View>
                    <Text style={styles.entryWeight}>{entry.weight} kg</Text>
                    <Text style={styles.entryDate}>{entry.date}</Text>
                  </View>
                  <View style={styles.changeContainer}>
                    <Ionicons
                      name={entry.change < 0 ? 'trending-down' : 'trending-up'}
                      size={20}
                      color={entry.change < 0 ? Colors.black : Colors.text.secondary}
                    />
                    <Text
                      style={[
                        styles.changeText,
                        entry.change < 0 && styles.negativeChange,
                      ]}
                    >
                      {entry.change > 0 ? '+' : ''}
                      {entry.change} kg
                    </Text>
                  </View>
                </View>
              </Card>
            ))}
          </View>
        </ScrollView>

        {/* Bottom Actions */}
        <View style={styles.bottomActions}>
          <Button title="Save Weight" onPress={handleSave} fullWidth />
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
  inputCard: {
    alignItems: 'center',
    paddingVertical: Spacing['2xl'],
  },
  inputLabel: {
    fontSize: Typography.fontSize.base,
    color: Colors.text.secondary,
    marginBottom: Spacing.md,
  },
  weightInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  weightInput: {
    marginBottom: 0,
    width: 120,
  },
  weightInputText: {
    fontSize: Typography.fontSize['4xl'],
    fontWeight: Typography.fontWeight.bold,
    textAlign: 'center',
  },
  unitText: {
    fontSize: Typography.fontSize['2xl'],
    color: Colors.text.secondary,
  },
  notesInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
    marginBottom: Spacing.md,
  },
  entryCard: {
    marginBottom: Spacing.sm,
  },
  entryContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  entryWeight: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.black,
    marginBottom: 4,
  },
  entryDate: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  changeText: {
    fontSize: Typography.fontSize.base,
    color: Colors.text.secondary,
  },
  negativeChange: {
    color: Colors.black,
  },
  bottomActions: {
    padding: Spacing.xl,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.white,
  },
});

