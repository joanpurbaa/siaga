import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MapTrifoldIcon } from 'phosphor-react-native/src/icons/MapTrifold';
import { ListBulletsIcon } from 'phosphor-react-native/src/icons/ListBullets';
import { Colors, Layout, Type } from '@/constants/theme';

interface SakelarTampilanProps {
  mode: 'peta' | 'daftar';
  onChange: (mode: 'peta' | 'daftar') => void;
}

/**
 * SakelarTampilan (FigCraft): radius 6, border 1.5px navy, tanpa shadow.
 */
export function SakelarTampilan({ mode, onChange }: SakelarTampilanProps) {
  return (
    <View style={styles.wrap}>
      <Pressable
        onPress={() => onChange('peta')}
        accessibilityRole="tab"
        accessibilityState={{ selected: mode === 'peta' }}
        style={[styles.tab, mode === 'peta' && styles.tabActive]}
      >
        <MapTrifoldIcon
          size={18}
          weight="fill"
          color={mode === 'peta' ? Colors.white : Colors.navy}
        />
        <Text style={[styles.label, mode === 'peta' && styles.labelActive]}>
          Peta
        </Text>
      </Pressable>

      <Pressable
        onPress={() => onChange('daftar')}
        accessibilityRole="tab"
        accessibilityState={{ selected: mode === 'daftar' }}
        style={[styles.tab, mode === 'daftar' && styles.tabActive]}
      >
        <ListBulletsIcon
          size={18}
          weight="bold"
          color={mode === 'daftar' ? Colors.white : Colors.navy}
        />
        <Text style={[styles.label, mode === 'daftar' && styles.labelActive]}>
          Daftar
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    height: Layout.inputHeight,
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Layout.controlRadius,
    borderWidth: 1.5,
    borderColor: Colors.navy,
    overflow: 'hidden',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 10,
  },
  tabActive: {
    backgroundColor: Colors.navy,
  },
  label: {
    ...Type.smB,
    color: Colors.navy,
  },
  labelActive: {
    color: Colors.white,
  },
});
