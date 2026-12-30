import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CheckCircleIcon } from 'phosphor-react-native/src/icons/CheckCircle';
import { XCircleIcon } from 'phosphor-react-native/src/icons/XCircle';
import { Colors, Layout, Type } from '@/constants/theme';
import { Tombol } from './Tombol';

interface HasilLayarProps {
  tone: 'teal' | 'crimson';
  title: string;
  subtitle: string;
  details?: ReactNode;
  primaryLabel: string;
  onPrimary: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
}

export function HasilLayar({
  tone,
  title,
  subtitle,
  details,
  primaryLabel,
  onPrimary,
  secondaryLabel,
  onSecondary,
}: HasilLayarProps) {
  const bg = tone === 'teal' ? Colors.teal : Colors.crimson;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bg }]}>
      <View style={styles.center}>
        <View style={styles.iconWrap}>
          {tone === 'teal' ? (
            <CheckCircleIcon size={64} weight="fill" color={Colors.white} />
          ) : (
            <XCircleIcon size={64} weight="fill" color={Colors.white} />
          )}
        </View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
        {details ? <View style={styles.details}>{details}</View> : null}
      </View>

      <View style={styles.actions}>
        <Tombol label={primaryLabel} onPress={onPrimary} variant="putih" />
        {secondaryLabel && onSecondary ? (
          <Tombol
            label={secondaryLabel}
            onPress={onSecondary}
            variant="teksPutih"
          />
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Layout.boardMargin,
    paddingBottom: 20,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  iconWrap: {
    marginBottom: 4,
  },
  title: {
    ...Type.h1,
    color: Colors.white,
    textAlign: 'center',
  },
  subtitle: {
    ...Type.body,
    color: Colors.white,
    textAlign: 'center',
    opacity: 0.92,
  },
  details: {
    width: '100%',
    marginTop: 12,
    backgroundColor: 'rgba(12, 26, 62, 0.22)',
    borderRadius: Layout.controlRadius,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    padding: 14,
    gap: 8,
  },
  actions: {
    gap: 8,
  },
});
