import type { ReactNode } from 'react';
import { StyleSheet, Text, TextInput, View, type KeyboardTypeOptions } from 'react-native';
import { Colors, Layout, Type } from '@/constants/theme';

interface IsianProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  multiline?: boolean;
  maxLength?: number;
  helper?: string;
  rightIcon?: ReactNode;
  keyboardType?: KeyboardTypeOptions;
}

export function Isian({
  label,
  value,
  onChangeText,
  placeholder,
  multiline = false,
  maxLength,
  helper,
  rightIcon,
  keyboardType,
}: IsianProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        {maxLength ? (
          <Text style={styles.counter}>
            {value.length}/{maxLength}
          </Text>
        ) : null}
      </View>

      <View style={[styles.box, multiline && styles.boxMultiline]}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={Colors.muted}
          multiline={multiline}
          maxLength={maxLength}
          keyboardType={keyboardType}
          textAlignVertical={multiline ? 'top' : 'center'}
          style={[styles.input, multiline && styles.inputMultiline]}
          accessibilityLabel={label}
        />
        {rightIcon ? <View style={styles.right}>{rightIcon}</View> : null}
      </View>

      {helper ? <Text style={styles.helper}>{helper}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 6,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    ...Type.smB,
    color: Colors.text,
  },
  counter: {
    ...Type.sm,
    color: Colors.text2,
  },
  box: {
    minHeight: Layout.inputHeight,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Layout.controlRadius,
    borderWidth: 1.5,
    borderColor: Colors.inputLine,
    paddingHorizontal: 12,
    gap: 8,
  },
  boxMultiline: {
    minHeight: 96,
    alignItems: 'flex-start',
    paddingVertical: 10,
  },
  input: {
    ...Type.body,
    color: Colors.text,
    flex: 1,
    paddingVertical: 0,
  },
  inputMultiline: {
    minHeight: 74,
  },
  right: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  helper: {
    ...Type.sm,
    color: Colors.text2,
  },
});
