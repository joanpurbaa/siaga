import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Layout, Type } from '@/constants/theme';
import { Judul } from '@/components/ui/Judul';
import { Isian } from '@/components/ui/Isian';
import { Tombol } from '@/components/ui/Tombol';

/**
 * Layar 13: Buat grup keluarga.
 */
export default function BuatGrupScreen() {
  const router = useRouter();
  const [groupName, setGroupName] = useState('Keluarga Wiratama');
  const [selfName, setSelfName] = useState('Nadia');

  const valid = groupName.trim().length > 0 && selfName.trim().length > 0;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Judul title="Buat grup keluarga" />

      <View style={styles.body}>
        <View style={styles.form}>
          <Isian
            label="Nama grup keluarga"
            value={groupName}
            onChangeText={setGroupName}
            placeholder="Mis. Keluarga Wiratama"
            maxLength={32}
          />
          <Isian
            label="Nama kamu di grup"
            value={selfName}
            onChangeText={setSelfName}
            placeholder="Mis. Nadia"
            maxLength={24}
          />
          <Text style={styles.helper}>
            Setelah dibuat, kamu akan mendapat kode 6 angka. Grup aktif setelah 1 anggota lain ikut bergabung.
          </Text>
        </View>

        <Tombol
          label={valid ? 'Buat kode 6 angka' : 'Isi nama grup dan nama kamu'}
          onPress={() => router.push('/keluarga/kode')}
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
