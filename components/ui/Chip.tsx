import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  selected = false,
  onPress,
  size = 'md',
  style,
}) => {
  const chipStyles = [
    styles.base,
    styles[size],
    selected ? styles.selected : styles.unselected,
    style,
  ];

  const textStyles = [
    styles.text,
    styles[`${size}Text`],
    selected ? styles.selectedText : styles.unselectedText,
  ];

  return (
    <TouchableOpacity
      style={chipStyles}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={!onPress}
    >
      <Text style={textStyles}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sm: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    minHeight: 28,
  },
  md: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    minHeight: 36,
  },
  selected: {
    backgroundColor: Colors.black,
    borderColor: Colors.black,
  },
  unselected: {
    backgroundColor: Colors.white,
    borderColor: Colors.border,
  },
  text: {
    fontWeight: Typography.fontWeight.medium,
  },
  smText: {
    fontSize: Typography.fontSize.xs,
  },
  mdText: {
    fontSize: Typography.fontSize.sm,
  },
  selectedText: {
    color: Colors.white,
  },
  unselectedText: {
    color: Colors.text.primary,
  },
});

