import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CaretRightIcon } from 'phosphor-react-native/src/icons/CaretRight';
import { Colors, Layout, Type } from '@/constants/theme';
import type { PointItem } from '@/data/types';
import { Piktogram } from './Piktogram';
import { Status } from './Status';

interface BarisTitikProps {
  point: PointItem;
  onPress?: () => void;
}

function splitDistance(label: string) {
  const parts = label.trim().split(/\s+/);
  if (parts.length >= 2) {
    return {
      num: parts[0],
      unit: parts[1] === 'm' ? 'meter' : parts[1],
    };
  }
  return { num: label, unit: '' };
}

/**
 * Baris daftar titik: penuh selebar layar, radius 0, garis pemisah bawah #CCD4E1, tanpa shadow.
 */
export function BarisTitik({ point, onPress }: BarisTitikProps) {
  const isHazard = point.cat === 'bahaya';
  const dist = splitDistance(point.distanceLabel);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${point.name}, ${point.distanceLabel}, ${point.statusLabel ?? ''}`}
      style={({ pressed }) => [
        styles.row,
        isHazard && styles.rowHazard,
        { opacity: pressed ? 0.85 : 1 },
      ]}
    >
      <View style={styles.distCol}>
        <Text style={styles.distNum} numberOfLines={1}>
          {dist.num}
        </Text>
        <Text style={styles.distUnit} numberOfLines={1}>
          {dist.unit}
        </Text>
      </View>

      <Piktogram category={point.cat} size={40} />

      <View style={styles.infoCol}>
        <Text style={styles.name} numberOfLines={1}>
          {point.name}
        </Text>
        <Status
          status={isHazard ? 'penuh' : point.status}
          label={isHazard ? 'Jangan didekati' : point.statusLabel}
        />
      </View>

      <CaretRightIcon size={18} weight="bold" color={Colors.text2} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: Layout.rowHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  rowHazard: {
    backgroundColor: Colors.yellowBg,
  },
  distCol: {
    width: 48,
    alignItems: 'flex-start',
  },
  distNum: {
    ...Type.num,
    color: Colors.text,
  },
  distUnit: {
    ...Type.sm,
    color: Colors.text2,
  },
  infoCol: {
    flex: 1,
    gap: 2,
  },
  name: {
    ...Type.title,
    color: Colors.text,
  },
});
