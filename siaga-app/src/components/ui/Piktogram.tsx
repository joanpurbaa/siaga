import { StyleSheet, View } from 'react-native';
import Svg, { Polygon } from 'react-native-svg';
import { TentIcon } from 'phosphor-react-native/src/icons/Tent';
import { ForkKnifeIcon } from 'phosphor-react-native/src/icons/ForkKnife';
import { FirstAidIcon } from 'phosphor-react-native/src/icons/FirstAid';
import { ToiletIcon } from 'phosphor-react-native/src/icons/Toilet';
import { LightningIcon } from 'phosphor-react-native/src/icons/Lightning';
import { WarningIcon } from 'phosphor-react-native/src/icons/Warning';
import { CategoryMeta, Layout, type CategoryKey } from '@/constants/theme';

interface PiktogramProps {
  category: CategoryKey;
  size?: 28 | 40;
}

function renderCategoryIcon(category: CategoryKey, iconSize: number, color: string) {
  switch (category) {
    case 'ungsi':
      return <TentIcon size={iconSize} weight="fill" color={color} />;
    case 'air':
      return <ForkKnifeIcon size={iconSize} weight="fill" color={color} />;
    case 'medis':
      return <FirstAidIcon size={iconSize} weight="fill" color={color} />;
    case 'toilet':
      return <ToiletIcon size={iconSize} weight="fill" color={color} />;
    case 'cas':
      return <LightningIcon size={iconSize} weight="fill" color={color} />;
    case 'bahaya':
      return <WarningIcon size={iconSize} weight="fill" color={color} />;
  }
}

/**
 * Piktogram kategori: fasilitas berbentuk kotak, zona bahaya berbentuk segitiga.
 */
export function Piktogram({ category, size = 40 }: PiktogramProps) {
  const meta = CategoryMeta[category];
  const iconSize = size === 40 ? 22 : 16;

  if (category === 'bahaya') {
    const triIconSize = size === 40 ? 18 : 13;
    return (
      <View
        style={[styles.wrap, { width: size, height: size }]}
        accessibilityLabel={meta.label}
      >
        <Svg width={size} height={size} viewBox="0 0 40 40">
          <Polygon points="20,2 39,36 1,36" fill={meta.plateColor} />
        </Svg>
        <View style={[styles.triIcon, { top: size === 40 ? 14 : 10 }]}>
          {renderCategoryIcon(category, triIconSize, meta.iconColor)}
        </View>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.square,
        {
          width: size,
          height: size,
          backgroundColor: meta.plateColor,
        },
      ]}
      accessibilityLabel={meta.label}
    >
      {renderCategoryIcon(category, iconSize, meta.iconColor)}
    </View>
  );
}

const styles = StyleSheet.create({
  square: {
    borderRadius: Layout.controlRadius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  triIcon: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
