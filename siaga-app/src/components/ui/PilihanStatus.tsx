import { Pressable, StyleSheet, View } from 'react-native';
import { Colors, Layout, StatusMeta, type StatusKey } from '@/constants/theme';
import { Status } from './Status';

interface PilihanStatusProps {
  value: Extract<StatusKey, 'ada' | 'hampir' | 'penuh'>;
  onChange: (value: Extract<StatusKey, 'ada' | 'hampir' | 'penuh'>) => void;
}

const OPTIONS: Extract<StatusKey, 'ada' | 'hampir' | 'penuh'>[] = [
  'ada',
  'hampir',
  'penuh',
];

export function PilihanStatus({ value, onChange }: PilihanStatusProps) {
  return (
    <View style={styles.row}>
      {OPTIONS.map((opt) => {
        const selected = value === opt;
        const meta = StatusMeta[opt];
        return (
          <Pressable
            key={opt}
            onPress={() => onChange(opt)}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            style={[
              styles.option,
              selected && {
                backgroundColor: meta.bgColor,
                borderColor: meta.color,
              },
            ]}
          >
            <Status status={opt} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  option: {
    flex: 1,
    minHeight: 46,
    borderRadius: Layout.controlRadius,
    borderWidth: 1.5,
    borderColor: Colors.line,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
});
