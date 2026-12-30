import { StyleSheet, View } from 'react-native';
import { Colors } from '@/constants/theme';

interface KapasitasBarProps {
  filled: number;
  total: number;
}

const BLOCK_COUNT = 10;

export function KapasitasBar({ filled, total }: KapasitasBarProps) {
  const ratio = total > 0 ? Math.min(1, Math.max(0, filled / total)) : 0;
  const filledBlocks = Math.round(ratio * BLOCK_COUNT);
  const activeColor =
    ratio >= 0.95 ? Colors.crimson : ratio >= 0.75 ? Colors.yellow : Colors.teal;

  return (
    <View
      style={styles.row}
      accessibilityLabel={`Terisi ${filled} dari ${total}`}
    >
      {Array.from({ length: BLOCK_COUNT }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.block,
            { backgroundColor: index < filledBlocks ? activeColor : Colors.line },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 4,
  },
  block: {
    flex: 1,
    height: 10,
    borderRadius: 2,
  },
});
