import { Pressable, StyleSheet, Text, View } from 'react-native';
import { PathIcon } from 'phosphor-react-native/src/icons/Path';
import { ShareNetworkIcon } from 'phosphor-react-native/src/icons/ShareNetwork';
import { CategoryMeta, Colors, Layout, Shadow, Type } from '@/constants/theme';
import type { PointItem } from '@/data/types';
import { Panah } from './Panah';
import { Status } from './Status';
import { Tombol } from './Tombol';
import { TombolIkon } from './TombolIkon';

interface KartuTitikProps {
  point: PointItem;
  onPress?: () => void;
  onRoute?: () => void;
}

/**
 * Kartu mengambang di atas peta (FigCraft): radius 10, Shadow.floating navy, tanpa border.
 */
export function KartuTitik({ point, onPress, onRoute }: KartuTitikProps) {
  const isHazard = point.cat === 'bahaya';
  const meta = CategoryMeta[point.cat];
  const leftBg = isHazard ? Colors.yellow : meta.plateColor;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${point.name}, ${point.distanceLabel}`}
      style={({ pressed }) => [
        styles.shadowWrap,
        Shadow.floating,
        { opacity: pressed ? 0.94 : 1 },
      ]}
    >
      <View style={styles.card}>
        <View style={[styles.leftBox, { backgroundColor: leftBg }]}>
          <Panah
            angleDeg={point.bearingDeg}
            size={36}
            tone={isHazard ? 'navy' : 'white'}
          />
          <Text
            style={[styles.dist, isHazard && styles.distHazard]}
            numberOfLines={1}
          >
            {point.distanceLabel}
          </Text>
        </View>

        <View style={styles.rightBox}>
          <Text style={styles.catLabel} numberOfLines={1}>
            {meta.label}
          </Text>
          <Text style={styles.name} numberOfLines={1}>
            {point.name}
          </Text>
          <Status
            status={isHazard ? 'penuh' : point.status}
            label={isHazard ? 'Jangan didekati' : point.statusLabel}
          />
          {!isHazard ? (
            <View style={styles.actionRow}>
              <Tombol
                label="Tunjukkan jalan"
                onPress={onRoute ?? onPress}
                variant="utama"
                size="kecil"
                style={styles.routeBtn}
                icon={<PathIcon size={16} weight="bold" color={Colors.navy} />}
              />
              <TombolIkon
                onPress={onPress}
                size={44}
                tone="surface"
                bordered
                accessibilityLabel="Detail titik"
                icon={
                  <ShareNetworkIcon
                    size={18}
                    weight="fill"
                    color={Colors.text}
                  />
                }
              />
            </View>
          ) : (
            <View style={styles.actionRow}>
              <Tombol
                label="Detail zona bahaya"
                onPress={onPress}
                variant="garis"
                size="kecil"
                style={styles.routeBtn}
              />
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  shadowWrap: {
    borderRadius: Layout.boardRadius,
    backgroundColor: Colors.surface,
  },
  card: {
    flexDirection: 'row',
    borderRadius: Layout.boardRadius,
    overflow: 'hidden',
    backgroundColor: Colors.surface,
    height: 140,
  },
  leftBox: {
    width: 82,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 6,
    gap: 8,
  },
  dist: {
    ...Type.num,
    color: Colors.white,
  },
  distHazard: {
    color: Colors.navy,
  },
  rightBox: {
    flex: 1,
    padding: 12,
    gap: 4,
    justifyContent: 'center',
  },
  catLabel: {
    ...Type.sm,
    color: Colors.text2,
  },
  name: {
    ...Type.title,
    color: Colors.text,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  routeBtn: {
    flex: 1,
  },
});
