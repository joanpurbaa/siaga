import { StyleSheet, Text, View } from 'react-native';
import { SealCheckIcon } from 'phosphor-react-native/src/icons/SealCheck';
import { Colors, Layout, Type } from '@/constants/theme';

interface SegelProps {
  label?: string;
  compact?: boolean;
}

export function Segel({ label = 'Ditandatangani BPBD', compact = false }: SegelProps) {
  return (
    <View style={[styles.badge, compact && styles.badgeCompact]}>
      <SealCheckIcon size={compact ? 14 : 16} weight="fill" color={Colors.blue} />
      <Text style={[styles.text, compact && styles.textCompact]} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    backgroundColor: Colors.blueBg,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Layout.controlRadius,
  },
  badgeCompact: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    gap: 4,
  },
  text: {
    ...Type.smB,
    color: Colors.blue,
  },
  textCompact: {
    ...Type.tab,
    color: Colors.blue,
  },
});
