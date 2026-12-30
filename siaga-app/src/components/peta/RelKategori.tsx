import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GridFourIcon } from 'phosphor-react-native/src/icons/GridFour';
import { TentIcon } from 'phosphor-react-native/src/icons/Tent';
import { ForkKnifeIcon } from 'phosphor-react-native/src/icons/ForkKnife';
import { FirstAidIcon } from 'phosphor-react-native/src/icons/FirstAid';
import { ToiletIcon } from 'phosphor-react-native/src/icons/Toilet';
import { LightningIcon } from 'phosphor-react-native/src/icons/Lightning';
import { WarningIcon } from 'phosphor-react-native/src/icons/Warning';
import { CategoryMeta, Colors, Layout, Shadow, Type, type CategoryKey } from '@/constants/theme';

interface RelKategoriProps {
  selected: CategoryKey | 'semua';
  onSelect: (category: CategoryKey | 'semua') => void;
}

const CATEGORIES: CategoryKey[] = ['ungsi', 'air', 'medis', 'toilet', 'cas', 'bahaya'];

function renderCatIcon(cat: CategoryKey, color: string) {
  switch (cat) {
    case 'ungsi':
      return <TentIcon size={18} weight="fill" color={color} />;
    case 'air':
      return <ForkKnifeIcon size={18} weight="fill" color={color} />;
    case 'medis':
      return <FirstAidIcon size={18} weight="fill" color={color} />;
    case 'toilet':
      return <ToiletIcon size={18} weight="fill" color={color} />;
    case 'cas':
      return <LightningIcon size={18} weight="fill" color={color} />;
    case 'bahaya':
      return <WarningIcon size={18} weight="fill" color={color} />;
  }
}

/**
 * RelKategori mengambang di kiri peta (FigCraft): lebar 60, radius 8, Shadow.floating, tanpa border.
 */
export function RelKategori({ selected, onSelect }: RelKategoriProps) {
  return (
    <View style={[styles.rail, Shadow.floating]}>
      <Pressable
        onPress={() => onSelect('semua')}
        accessibilityRole="button"
        accessibilityLabel="Semua kategori"
        style={[styles.item, selected === 'semua' && styles.itemAllActive]}
      >
        <GridFourIcon
          size={18}
          weight="fill"
          color={selected === 'semua' ? Colors.white : Colors.navy}
        />
        <Text
          style={[
            styles.label,
            selected === 'semua' && styles.labelAllActive,
          ]}
        >
          Semua
        </Text>
      </Pressable>

      {CATEGORIES.map((cat) => {
        const isActive = selected === cat;
        const meta = CategoryMeta[cat];
        const iconColor = isActive
          ? Colors.white
          : cat === 'bahaya'
            ? Colors.brown
            : meta.plateColor;

        return (
          <Pressable
            key={cat}
            onPress={() => onSelect(isActive ? 'semua' : cat)}
            accessibilityRole="button"
            accessibilityLabel={meta.label}
            style={[
              styles.item,
              isActive && { backgroundColor: meta.plateColor },
            ]}
          >
            {renderCatIcon(cat, iconColor)}
            <Text
              style={[
                styles.label,
                isActive && { color: cat === 'bahaya' ? Colors.navy : Colors.white },
              ]}
              numberOfLines={1}
            >
              {meta.shortLabel}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  rail: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.tileRadius,
    overflow: 'hidden',
    width: 60,
  },
  item: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 2,
    gap: 2,
    minHeight: 48,
  },
  itemAllActive: {
    backgroundColor: Colors.navy,
  },
  label: {
    ...Type.tab,
    fontSize: 11,
    lineHeight: 13,
    color: Colors.text,
  },
  labelAllActive: {
    color: Colors.white,
  },
});
