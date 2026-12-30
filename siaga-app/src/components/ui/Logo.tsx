import { StyleSheet, View } from 'react-native';
import { Colors, Layout } from '@/constants/theme';
import { Panah } from './Panah';

interface LogoProps {
  size?: number;
}

/**
 * Logo Siaga: plat biru, garis tepi putih, panah oranye ke timur laut (45 derajat).
 */
export function Logo({ size = 56 }: LogoProps) {
  const pad = Math.max(3, Math.round(size * 0.08));
  const arrowSize = Math.round(size * 0.56);

  return (
    <View
      style={[
        styles.outer,
        {
          width: size,
          height: size,
          padding: pad,
          borderRadius: Layout.boardRadius,
        },
      ]}
      accessibilityLabel="Logo Siaga"
    >
      <View style={styles.inner}>
        <Panah angleDeg={45} size={arrowSize} tone="orange" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    backgroundColor: Colors.blue,
  },
  inner: {
    flex: 1,
    borderRadius: Layout.boardInnerRadius,
    borderWidth: 2,
    borderColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
