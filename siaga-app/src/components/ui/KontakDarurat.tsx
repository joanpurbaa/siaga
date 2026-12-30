import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { PhoneIcon } from 'phosphor-react-native/src/icons/Phone';
import { Colors, Layout, Type } from '@/constants/theme';
import { Papan } from './Papan';

interface KontakDaruratProps {
  number: string;
  name: string;
  note?: string;
  primary?: boolean;
}

/**
 * KontakDarurat sesuai FigCraft: kartu 115/119 beradius 8 tanpa border/shadow;
 * 112 memakai Papan merah penuh di bawah.
 */
export function KontakDarurat({
  number,
  name,
  note,
  primary = false,
}: KontakDaruratProps) {
  const handleCall = () => {
    Linking.openURL(`tel:${number}`).catch(() => {});
  };

  if (primary) {
    return (
      <Pressable
        onPress={handleCall}
        accessibilityRole="button"
        accessibilityLabel={`Panggil ${number}, ${name}`}
        style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}
      >
        <Papan tone="crimson" innerStyle={styles.primaryInner}>
          <View style={styles.primaryRow}>
            <PhoneIcon size={32} weight="fill" color={Colors.white} />
            <View style={styles.primaryMeta}>
              <Text style={styles.primaryTitle}>Panggil {number}</Text>
              <Text style={styles.primaryNote}>
                {note ?? 'Gratis, tetap bisa saat pulsa habis'}
              </Text>
            </View>
          </View>
        </Papan>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={handleCall}
      accessibilityRole="button"
      accessibilityLabel={`Hubungi ${number}, ${name}`}
      style={({ pressed }) => [styles.card, { opacity: pressed ? 0.85 : 1 }]}
    >
      <View style={styles.info}>
        <Text style={styles.num}>{number}</Text>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>
      </View>
      <PhoneIcon size={22} weight="fill" color={Colors.crimson} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  primaryInner: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  primaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  primaryMeta: {
    gap: 2,
  },
  primaryTitle: {
    ...Type.h1,
    color: Colors.white,
  },
  primaryNote: {
    ...Type.sm,
    color: Colors.white,
    opacity: 0.92,
  },
  card: {
    flex: 1,
    minHeight: 88,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    backgroundColor: Colors.surface,
    borderRadius: Layout.tileRadius,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  num: {
    ...Type.disp,
    fontSize: 38,
    lineHeight: 40,
    color: Colors.text,
  },
  name: {
    ...Type.sm,
    color: Colors.text2,
  },
});
