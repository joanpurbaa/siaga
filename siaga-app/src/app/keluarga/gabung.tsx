import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Layout, Type } from '@/constants/theme';
import { Judul } from '@/components/ui/Judul';
import { Isian } from '@/components/ui/Isian';
import { Tombol } from '@/components/ui/Tombol';

/**
 * Layar 15: Gabung grup keluarga dengan kode 6 angka.
 */
export default function GabungGrupScreen() {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [name, setName] = useState('');

  const valid = code.replace(/\s/g, '').length === 6 && name.trim().length > 0;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Judul title="Gabung grup" />

      <View style={styles.body}>
        <View style={styles.form}>
          <Isian
            label="Kode grup (6 angka)"
            value={code}
            onChangeText={setCode}
            placeholder="736 204"
            keyboardType="number-pad"
            maxLength={7}
          />
          <Isian
            label="Nama kamu"
            value={name}
            onChangeText={setName}
            placeholder="Mis. Bagas"
            maxLength={24}
          />
          <Text style={styles.helper}>
            Dekatkan HP kamu ke pembuat grup. Maksimal 5 kali salah memasukkan kode.
          </Text>
        </View>

        <Tombol
          label={valid ? 'Gabung ke grup' : 'Masukkan kode 6 angka & nama'}
          onPress={() => router.replace('/(tabs)/keluarga')}
          variant={valid ? 'utama' : 'kunci'}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.canvas,
  },
  body: {
    flex: 1,
    padding: Layout.formMargin,
    justifyContent: 'space-between',
  },
  form: {
    gap: 14,
  },
  helper: {
    ...Type.sm,
    color: Colors.text2,
  },
});
