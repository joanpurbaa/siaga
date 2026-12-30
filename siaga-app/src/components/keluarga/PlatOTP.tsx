import { StyleSheet, Text, View } from 'react-native';
import { Colors, Layout, Type } from '@/constants/theme';

interface PlatOTPProps {
  code: string;
  caption?: string;
}

export function PlatOTP({ code, caption }: PlatOTPProps) {
  return (
    <View style={styles.plate}>
      <Text style={styles.code} selectable>
        {code}
      </Text>
      {caption ? <Text style={styles.caption}>{caption}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  plate: {
    backgroundColor: Colors.blueBg,
    borderRadius: Layout.boardRadius,
    borderWidth: 2,
    borderColor: Colors.blue,
    paddingVertical: 18,
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 6,
  },
  code: {
    ...Type.disp,
    color: Colors.blue,
    letterSpacing: 4,
  },
  caption: {
    ...Type.smB,
    color: Colors.text2,
    textAlign: 'center',
  },
});
