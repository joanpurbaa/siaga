import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { LockIcon } from 'phosphor-react-native/src/icons/Lock';
import { Colors, Layout, Type } from '@/constants/theme';

export type TombolVariant =
  | 'utama'
  | 'biru'
  | 'garis'
  | 'bahaya'
  | 'garisBahaya'
  | 'aman'
  | 'kunci'
  | 'teks'
  | 'putih'
  | 'teksPutih'
  | 'amber'
  | 'teksAmber';

interface TombolProps {
  label: string;
  onPress?: () => void;
  variant?: TombolVariant;
  size?: 'utama' | 'kecil';
  icon?: ReactNode;
  style?: ViewStyle;
  accessibilityLabel?: string;
}

const VARIANT_STYLES: Record<
  TombolVariant,
  { bg: string; text: string; border?: string; borderWidth?: number }
> = {
  utama: { bg: Colors.orange, text: Colors.navy },
  biru: { bg: Colors.blue, text: Colors.white },
  garis: { bg: Colors.surface, text: Colors.text, border: Colors.inputLine, borderWidth: 1.5 },
  bahaya: { bg: Colors.crimson, text: Colors.white },
  garisBahaya: { bg: Colors.surface, text: Colors.crimson, border: Colors.crimson, borderWidth: 1.5 },
  aman: { bg: Colors.teal, text: Colors.white },
  kunci: { bg: Colors.lockedFill, text: Colors.text2 },
  teks: { bg: 'transparent', text: Colors.blue },
  putih: { bg: Colors.white, text: Colors.navy },
  teksPutih: { bg: 'transparent', text: Colors.white },
  amber: { bg: Colors.dark.bg, text: Colors.dark.amber, border: Colors.dark.amber, borderWidth: 1.5 },
  teksAmber: { bg: 'transparent', text: Colors.dark.text },
};

export function Tombol({
  label,
  onPress,
  variant = 'utama',
  size = 'utama',
  icon,
  style,
  accessibilityLabel,
}: TombolProps) {
  const palette = VARIANT_STYLES[variant];
  const isLocked = variant === 'kunci';
  const height = size === 'kecil' ? Layout.buttonSmallHeight : Layout.buttonHeight;

  return (
    <Pressable
      onPress={isLocked ? undefined : onPress}
      disabled={isLocked}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: isLocked }}
      style={({ pressed }) => [
        styles.base,
        {
          height,
          backgroundColor: palette.bg,
          borderColor: palette.border ?? 'transparent',
          borderWidth: palette.borderWidth ?? 0,
          opacity: pressed && !isLocked ? 0.85 : 1,
        },
        style,
      ]}
    >
      <View style={styles.content}>
        {isLocked ? (
          <LockIcon size={18} weight="fill" color={palette.text} />
        ) : (
          icon
        )}
        <Text
          style={[styles.label, { color: palette.text }]}
          numberOfLines={1}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Layout.controlRadius,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: Layout.touchMin,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  label: {
    ...Type.btn,
  },
});
