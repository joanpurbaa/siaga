import { StyleSheet, Text, View } from 'react-native';
import { Colors, Layout, Type } from '@/constants/theme';

interface LangkahProps {
  current: number;
  total: number;
  label?: string;
}

export function Langkah({ current, total, label }: LangkahProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.bars}>
        {Array.from({ length: total }).map((_, idx) => (
          <View
            key={idx}
            style={[
              styles.bar,
              {
                backgroundColor: idx < current ? Colors.blue : Colors.line,
              },
            ]}
          />
        ))}
      </View>
      <Text style={styles.text}>
        {label ?? `Langkah ${current} dari ${total}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 6,
  },
  bars: {
    flexDirection: 'row',
    gap: 6,
  },
  bar: {
    flex: 1,
    height: 6,
    borderRadius: Layout.controlRadius,
  },
  text: {
    ...Type.smB,
    color: Colors.text2,
  },
});
