import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { MagnifyingGlassIcon } from 'phosphor-react-native/src/icons/MagnifyingGlass';
import { XIcon } from 'phosphor-react-native/src/icons/X';
import { Colors, Layout, Type } from '@/constants/theme';

interface CariProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export function Cari({
  value,
  onChangeText,
  placeholder = 'Cari posko, jalan, atau layanan',
}: CariProps) {
  return (
    <View style={styles.box}>
      <MagnifyingGlassIcon size={18} weight="bold" color={Colors.text2} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.muted}
        style={styles.input}
        returnKeyType="search"
        accessibilityLabel={placeholder}
      />
      {value.length > 0 ? (
        <Pressable
          onPress={() => onChangeText('')}
          accessibilityRole="button"
          accessibilityLabel="Hapus pencarian"
          hitSlop={8}
        >
          <XIcon size={18} weight="bold" color={Colors.text2} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    height: Layout.inputHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.surface,
    borderRadius: Layout.controlRadius,
    borderWidth: 1.5,
    borderColor: Colors.inputLine,
    paddingHorizontal: 12,
  },
  input: {
    ...Type.body,
    color: Colors.text,
    flex: 1,
    paddingVertical: 0,
  },
});
