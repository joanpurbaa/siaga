import type { ReactNode } from 'react';
import { Pressable, StyleSheet, type ViewStyle } from 'react-native';
import { Colors, Layout } from '@/constants/theme';

interface TombolIkonProps {
  icon: ReactNode;
  onPress?: () => void;
  size?: 44 | 48 | 52;
  tone?: 'surface' | 'blue' | 'navy' | 'amber' | 'transparent';
  bordered?: boolean;
  style?: ViewStyle;
  accessibilityLabel: string;
}

const TONE_BG = {
  surface: Colors.surface,
  blue: Colors.blue,
  navy: Colors.navy,
  amber: Colors.dark.bg,
  transparent: 'transparent',
} as const;

export function TombolIkon({
  icon,
  onPress,
  size = 44,
  tone = 'surface',
  bordered = false,
  style,
  accessibilityLabel,
}: TombolIkonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.base,
        {
          width: size,
          height: size,
          backgroundColor: TONE_BG[tone],
          borderWidth: bordered ? 1.5 : 0,
          borderColor: tone === 'amber' ? Colors.dark.amber : Colors.inputLine,
          opacity: pressed ? 0.8 : 1,
        },
        style,
      ]}
    >
      {icon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Layout.controlRadius,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
