import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { SunIcon } from 'phosphor-react-native/src/icons/Sun';
import { Colors, Layout, Type } from '@/constants/theme';
import { useSiagaData } from '@/features/use-siaga-state';
import { LembarQR } from '@/components/scan/LembarQR';
import { Tombol } from '@/components/ui/Tombol';

/**
 * Layar 22: QR posko untuk warga atau admin BPBD.
 */
export default function QRPoskoScreen() {
  const router = useRouter();
  const { officer, pkg } = useSiagaData();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headRow}>
          <Text style={styles.title}>QR posko</Text>
          <View style={styles.brightBadge}>
            <SunIcon size={16} weight="fill" color={Colors.orangeText} />
            <Text style={styles.brightText}>Layar terang</Text>
          </View>
        </View>

        <LembarQR
          title={`KIRIMAN PETUGAS • ${officer.postName.toUpperCase()}`}
          payload={`SIAGAU1.${officer.deviceCode}.${pkg.id}.SAPARUA368`}
          signed
          caption="Tunjukkan QR ini ke admin BPBD untuk dimasukkan ke paket berikutnya, atau ke relawan Mesh."
        />

        <Tombol
          label="Lihat riwayat kiriman"
          onPress={() => router.push('/petugas/riwayat')}
          variant="garis"
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.canvas,
  },
  scroll: {
    padding: Layout.formMargin,
    gap: 14,
    paddingBottom: 28,
  },
  headRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    ...Type.h1,
    color: Colors.text,
  },
  brightBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.orangeBg,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Layout.controlRadius,
  },
  brightText: {
    ...Type.smB,
    color: Colors.orangeText,
  },
});
