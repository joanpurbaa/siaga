import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { Colors, Layout } from '@/constants/theme';

interface PapanProps {
  children: ReactNode;
  tone?: 'blue' | 'crimson' | 'navy';
  style?: ViewStyle;
  innerStyle?: ViewStyle;
}

const TONE_COLORS = {
  blue: Colors.blue,
  crimson: Colors.crimson,
  navy: Colors.navy,
} as const;

/**
 * Papan rambu evakuasi: kotak luar radius 10, padding 5, garis tepi putih 2 px radius 6.
 */
export function Papan({ children, tone = 'blue', style, innerStyle }: PapanProps) {
  return (
    <View style={[styles.outer, { backgroundColor: TONE_COLORS[tone] }, style]}>
      <View style={[styles.inner, innerStyle]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    borderRadius: Layout.boardRadius,
    padding: Layout.boardPadding,
  },
  inner: {
    borderRadius: Layout.boardInnerRadius,
    borderWidth: 2,
    borderColor: Colors.white,
    padding: Layout.boardInnerPadding,
  },
});
