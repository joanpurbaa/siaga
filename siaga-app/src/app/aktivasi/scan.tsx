import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { QrCodeIcon } from 'phosphor-react-native/src/icons/QrCode';
import { Colors, Layout, Type } from '@/constants/theme';
import { MOCK_OFFICER } from '@/data/mock';
import { Judul } from '@/components/ui/Judul';
import { Langkah } from '@/components/ui/Langkah';
import { Tombol } from '@/components/ui/Tombol';
import { HasilLayar } from '@/components/ui/HasilLayar';

type CertState = 'scanning' | 'accepted' | 'rejected';

/**
 * Layar 25 (Scan sertifikat), 26 (Mode petugas aktif), 26b (Sertifikat ditolak).
 */
export default function AktivasiScanScreen() {
  const router = useRouter();
  const [state, setState] = useState<CertState>('scanning');

  if (state === 'accepted') {
    return (
      <HasilLayar
        tone="teal"
        title="Mode petugas aktif"
        subtitle={`Selamat bertugas, ${MOCK_OFFICER.name}. Sertifikat berlaku 7 hari sampai ${MOCK_OFFICER.validUntil}.`}
        details={
          <>
            <Text style={styles.detailText}>Posko: {MOCK_OFFICER.postName}</Text>
            <Text style={styles.detailText}>Kode HP: {MOCK_OFFICER.deviceCode}</Text>
          </>
        }
        primaryLabel="Buka posko saya"
        onPrimary={() => router.replace('/petugas')}
      />
    );
  }

  if (state === 'rejected') {
    return (
      <HasilLayar
        tone="crimson"
        title="Sertifikat ditolak"
        subtitle="Sertifikat bukan untuk HP ini, sudah dicabut, atau tanda tangan BPBD tidak sah."
        primaryLabel="Scan ulang"
        onPrimary={() => setState('scanning')}
        secondaryLabel="Kembali ke QR kunci HP"
        onSecondary={() => router.back()}
      />
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Judul title="Scan sertifikat" />

      <View style={styles.body}>
        <Langkah current={2} total={2} label="Langkah 2 dari 2 • Scan QR balasan admin" />

        <View style={styles.viewfinder}>
          <QrCodeIcon size={72} weight="fill" color={Colors.onBlue} />
          <Text style={styles.camText}>
            Arahkan kamera ke QR sertifikat (SIAGAC1) di layar admin BPBD
          </Text>
        </View>

        <View style={styles.actions}>
          <Tombol
            label="Simulasi sertifikat sah"
            onPress={() => setState('accepted')}
            variant="aman"
            size="kecil"
          />
          <Tombol
            label="Simulasi sertifikat ditolak"
            onPress={() => setState('rejected')}
            variant="garisBahaya"
            size="kecil"
          />
        </View>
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
    gap: 14,
    justifyContent: 'space-between',
  },
  viewfinder: {
    flex: 1,
    backgroundColor: Colors.navy,
    borderRadius: Layout.boardRadius,
    borderWidth: 2,
    borderColor: Colors.blue,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  camText: {
    ...Type.title,
    color: Colors.white,
    textAlign: 'center',
  },
  actions: {
    gap: 8,
  },
  detailText: {
    ...Type.bodyB,
    color: Colors.white,
  },
});
