import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { Colors, Typography, Spacing } from '@/constants/theme';

export default function ProfileSetupScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [gender, setGender] = useState<string>('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  const handleContinue = () => {
    // TODO: Save profile data
    router.push('/(setup)/goals');
  };

  return (
    <Screen scrollable safeArea>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.progress}>1 of 2</Text>
          <Text style={styles.title}>Tell us about yourself</Text>
          <Text style={styles.subtitle}>
            This helps us personalize your experience
          </Text>
        </View>

        <View style={styles.form}>
          <Input
            label="Full Name"
            placeholder="John Doe"
            value={name}
            onChangeText={setName}
          />

          <View style={styles.field}>
            <Text style={styles.label}>Gender</Text>
            <View style={styles.chipsContainer}>
              <Chip
                label="Male"
                selected={gender === 'male'}
                onPress={() => setGender('male')}
                style={styles.chip}
              />
              <Chip
                label="Female"
                selected={gender === 'female'}
                onPress={() => setGender('female')}
                style={styles.chip}
              />
              <Chip
                label="Other"
                selected={gender === 'other'}
                onPress={() => setGender('other')}
                style={styles.chip}
              />
            </View>
          </View>

          <Input
            label="Date of Birth"
            placeholder="DD/MM/YYYY"
            value={dateOfBirth}
            onChangeText={setDateOfBirth}
            keyboardType="numeric"
          />

          <View style={styles.row}>
            <Input
              label="Height (cm)"
              placeholder="170"
              value={height}
              onChangeText={setHeight}
              keyboardType="numeric"
              containerStyle={styles.halfInput}
            />
            <Input
              label="Weight (kg)"
              placeholder="70"
              value={weight}
              onChangeText={setWeight}
              keyboardType="numeric"
              containerStyle={styles.halfInput}
            />
          </View>
        </View>

        <View style={styles.footer}>
          <Button title="Continue" onPress={handleContinue} fullWidth />
          <TouchableOpacity
            onPress={() => router.push('/(setup)/goals')}
            style={styles.skipButton}
          >
            <Text style={styles.skipText}>Skip for now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.xl,
  },
  header: {
    marginBottom: Spacing.xl,
  },
  progress: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.tertiary,
    marginBottom: Spacing.sm,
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
  form: {
    flex: 1,
  },
  field: {
    marginBottom: Spacing.lg,
  },
  label: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  chip: {
    marginRight: Spacing.sm,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  halfInput: {
    flex: 1,
  },
  footer: {
    paddingTop: Spacing.lg,
  },
  skipButton: {
    alignSelf: 'center',
    marginTop: Spacing.md,
    padding: Spacing.sm,
  },
  skipText: {
    fontSize: Typography.fontSize.base,
    color: Colors.text.secondary,
  },
});

