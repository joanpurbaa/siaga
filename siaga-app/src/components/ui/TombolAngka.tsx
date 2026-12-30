import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Layout, Type } from '@/constants/theme';

interface TombolAngkaProps {
  value: number;
  max: number;
  onChange: (nextValue: number) => void;
}

const DELTAS = [-10, -1, 1, 10];

export function TombolAngka({ value, max, onChange }: TombolAngkaProps) {
  const applyDelta = (delta: number) => {
    const next = Math.max(0, Math.min(max, value + delta));
    onChange(next);
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.valueRow}>
        <Text style={styles.value}>{value}</Text>
        <Text style={styles.max}>/ {max} orang</Text>
      </View>

      <View style={styles.buttons}>
        {DELTAS.map((delta) => (
          <Pressable
            key={delta}
            onPress={() => applyDelta(delta)}
            accessibilityRole="button"
            accessibilityLabel={`${delta > 0 ? 'Tambah' : 'Kurangi'} ${Math.abs(delta)}`}
            style={({ pressed }) => [
              styles.btn,
              { opacity: pressed ? 0.8 : 1 },
            ]}
          >
            <Text style={styles.btnText}>
              {delta > 0 ? `+${delta}` : `${delta}`}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.controlRadius,
    borderWidth: 1,
    borderColor: Colors.line,
    padding: 12,
    gap: 10,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  value: {
    ...Type.h1,
    color: Colors.text,
  },
  max: {
    ...Type.body,
    color: Colors.text2,
  },
  buttons: {
    flexDirection: 'row',
    gap: 8,
  },
  btn: {
    flex: 1,
    height: 44,
    borderRadius: Layout.controlRadius,
    borderWidth: 1.5,
    borderColor: Colors.inputLine,
    backgroundColor: Colors.subtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    ...Type.btn,
    color: Colors.text,
  },
});
