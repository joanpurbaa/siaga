import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Layout, Type } from '@/constants/theme';
import { MOCK_FAMILY_GROUP } from '@/data/mock';
import { Judul } from '@/components/ui/Judul';
import { PlatOTP } from '@/components/keluarga/PlatOTP';
import { Tombol } from '@/components/ui/Tombol';

/**
 * Layar 17: Tambah anggota ke grup keluarga.
 */
export default function TambahAnggotaScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Judul title="Tambah anggota" />

      <View style={styles.body}>
        <View style={styles.top}>
          <PlatOTP
            code={MOCK_FAMILY_GROUP.addCode}
            caption="Kode tambah anggota • Berlaku 5 menit"
          />
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Cara menambahkan anggota</Text>
            <Text style={styles.cardBody}>
              1. Minta anggota baru membuka tab Keluarga → Gabung pakai kode.
            </Text>
            <Text style={styles.cardBody}>
              2. Bacakan kode {MOCK_FAMILY_GROUP.addCode} saat HP berdekatan.
            </Text>
          </View>
        </View>

        <Tombol
          label="Selesai"
          onPress={() => router.back()}
          variant="biru"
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
  top: {
    gap: 14,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.controlRadius,
    borderWidth: 1,
    borderColor: Colors.line,
    padding: 14,
    gap: 6,
  },
  cardTitle: {
    ...Type.title,
    color: Colors.text,
  },
  cardBody: {
    ...Type.body,
    color: Colors.text2,
  },
});
