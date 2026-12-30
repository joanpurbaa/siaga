import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MegaphoneIcon } from 'phosphor-react-native/src/icons/Megaphone';
import { CaretRightIcon } from 'phosphor-react-native/src/icons/CaretRight';
import { Colors, Type } from '@/constants/theme';
import type { AnnouncementLevel } from '@/data/types';

interface PitaArahanProps {
  level: AnnouncementLevel;
  title?: string;
  text: string;
  time?: string;
  variant?: 'banner' | 'inline';
  onPress?: () => void;
}

const BANNER_META: Record<
  AnnouncementLevel,
  { bg: string; fg: string; subFg: string; defaultTitle: string }
> = {
  darurat: {
    bg: Colors.crimson,
    fg: Colors.white,
    subFg: Colors.white,
    defaultTitle: 'Darurat, arahan resmi BPBD',
  },
  peringatan: {
    bg: Colors.yellow,
    fg: Colors.navy,
    subFg: Colors.yellowText,
    defaultTitle: 'Peringatan, arahan resmi BPBD',
  },
  info: {
    bg: Colors.blue,
    fg: Colors.white,
    subFg: Colors.onBlue,
    defaultTitle: 'Info resmi BPBD',
  },
};

const INLINE_META: Record<
  AnnouncementLevel,
  { bar: string; label: string }
> = {
  darurat: { bar: Colors.crimson, label: 'Darurat' },
  peringatan: { bar: Colors.yellow, label: 'Peringatan' },
  info: { bar: Colors.blue, label: 'Info' },
};

export function PitaArahan({
  level,
  title,
  text,
  time,
  variant = 'banner',
  onPress,
}: PitaArahanProps) {
  if (variant === 'inline') {
    const meta = INLINE_META[level];
    return (
      <View style={styles.inlineRow}>
        <View style={[styles.inlineBar, { backgroundColor: meta.bar }]} />
        <View style={styles.inlineBody}>
          <View style={styles.inlineMeta}>
            <Text style={styles.inlineLevel}>{meta.label}</Text>
            {time ? <Text style={styles.inlineTime}>{time}</Text> : null}
          </View>
          <Text style={styles.inlineText}>{text}</Text>
        </View>
      </View>
    );
  }

  const palette = BANNER_META[level];
  const heading = title ?? palette.defaultTitle;

  const content = (
    <View style={[styles.banner, { backgroundColor: palette.bg }]}>
      <MegaphoneIcon size={24} weight="fill" color={palette.fg} />
      <View style={styles.bannerBody}>
        <Text style={[styles.bannerTitle, { color: palette.subFg }]} numberOfLines={1}>
          {heading}
        </Text>
        <Text style={[styles.bannerText, { color: palette.fg }]} numberOfLines={1}>
          {text}
        </Text>
      </View>
      {onPress ? <CaretRightIcon size={18} weight="bold" color={palette.fg} /> : null}
    </View>
  );

  if (!onPress) return content;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${heading}: ${text}`}
      style={({ pressed }) => ({ opacity: pressed ? 0.88 : 1 })}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  bannerBody: {
    flex: 1,
    gap: 1,
  },
  bannerTitle: {
    ...Type.sm,
    opacity: 0.92,
  },
  bannerText: {
    ...Type.bodyB,
  },
  inlineRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 12,
  },
  inlineBar: {
    width: 4,
    borderRadius: 2,
  },
  inlineBody: {
    flex: 1,
    gap: 2,
  },
  inlineMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  inlineLevel: {
    ...Type.smB,
    color: Colors.text,
  },
  inlineTime: {
    ...Type.sm,
    color: Colors.text2,
  },
  inlineText: {
    ...Type.bodyB,
    color: Colors.text,
  },
});
