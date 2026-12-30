import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CaretRightIcon } from 'phosphor-react-native/src/icons/CaretRight';
import { TentIcon } from 'phosphor-react-native/src/icons/Tent';
import { ForkKnifeIcon } from 'phosphor-react-native/src/icons/ForkKnife';
import { FirstAidIcon } from 'phosphor-react-native/src/icons/FirstAid';
import { ToiletIcon } from 'phosphor-react-native/src/icons/Toilet';
import { LightningIcon } from 'phosphor-react-native/src/icons/Lightning';
import { WarningIcon } from 'phosphor-react-native/src/icons/Warning';
import { CategoryMeta, Colors, Layout, Type, type CategoryKey } from '@/constants/theme';

interface UbinKategoriProps {
  category: CategoryKey;
  distanceValue: string;
  distanceUnit: string;
  onPress?: () => void;
}

function renderPlainIcon(category: CategoryKey, color: string) {
  switch (category) {
    case 'ungsi':
      return <TentIcon size={24} weight="fill" color={color} />;
    case 'air':
      return <ForkKnifeIcon size={24} weight="fill" color={color} />;
    case 'medis':
      return <FirstAidIcon size={24} weight="fill" color={color} />;
    case 'toilet':
      return <ToiletIcon size={24} weight="fill" color={color} />;
    case 'cas':
      return <LightningIcon size={24} weight="fill" color={color} />;
    case 'bahaya':
      return <WarningIcon size={24} weight="fill" color={color} />;
  }
}

/**
 * Ubin kategori 3 kolom di halaman depan: radius 8, tanpa shadow, tanpa border.
 * Zona bahaya memakai latar kuning #FFC21A penuh.
 */
export function UbinKategori({
  category,
  distanceValue,
  distanceUnit,
  onPress,
}: UbinKategoriProps) {
  const meta = CategoryMeta[category];
  const isHazard = category === 'bahaya';
  const iconColor = isHazard ? Colors.navy : meta.plateColor;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${meta.label}, ${distanceValue} ${distanceUnit}`}
      style={({ pressed }) => [
        styles.tile,
        isHazard && styles.tileHazard,
        { opacity: pressed ? 0.85 : 1 },
      ]}
    >
      <View style={styles.topRow}>
        {renderPlainIcon(category, iconColor)}
        <CaretRightIcon
          size={14}
          weight="bold"
          color={isHazard ? Colors.navy : Colors.muted}
        />
      </View>

      <View style={styles.spacer} />

      <View style={styles.distRow}>
        <Text style={styles.distNum} numberOfLines={1}>
          {distanceValue}
        </Text>
        <Text style={styles.distUnit} numberOfLines={1}>
          {distanceUnit}
        </Text>
      </View>

      <Text
        style={[styles.label, isHazard && styles.labelHazard]}
        numberOfLines={1}
      >
        {meta.label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    minHeight: 112,
    backgroundColor: Colors.surface,
    borderRadius: Layout.tileRadius,
    padding: 12,
    gap: 2,
  },
  tileHazard: {
    backgroundColor: Colors.yellow,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  spacer: {
    flex: 1,
    minHeight: 10,
  },
  distRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 3,
  },
  distNum: {
    ...Type.num,
    color: Colors.text,
  },
  distUnit: {
    ...Type.smB,
    color: Colors.text,
  },
  label: {
    ...Type.sm,
    color: Colors.text2,
  },
  labelHazard: {
    ...Type.smB,
    color: Colors.navy,
  },
});
