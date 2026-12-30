import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeftIcon } from 'phosphor-react-native/src/icons/ArrowLeft';
import { Colors, Layout, Type } from '@/constants/theme';
import { TombolIkon } from './TombolIkon';

interface JudulProps {
  title: string;
  onBack?: () => void;
  right?: ReactNode;
  dark?: boolean;
}

export function Judul({ title, onBack, right, dark = false }: JudulProps) {
  const router = useRouter();
  const handleBack = onBack ?? (() => router.back());

  return (
    <View style={[styles.row, dark && styles.rowDark]}>
      <TombolIkon
        onPress={handleBack}
        size={44}
        tone={dark ? 'amber' : 'surface'}
        bordered={dark}
        accessibilityLabel="Kembali"
        icon={
          <ArrowLeftIcon
            size={22}
            weight="bold"
            color={dark ? Colors.dark.amber : Colors.text}
          />
        }
      />
      <Text
        style={[styles.title, dark && styles.titleDark]}
        numberOfLines={1}
      >
        {title}
      </Text>
      <View style={styles.right}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    height: Layout.headerHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: Layout.screenMargin,
  },
  rowDark: {
    backgroundColor: Colors.dark.bg,
  },
  title: {
    ...Type.h1,
    color: Colors.text,
    flex: 1,
  },
  titleDark: {
    color: Colors.dark.amber,
  },
  right: {
    minWidth: 44,
    alignItems: 'flex-end',
  },
});
