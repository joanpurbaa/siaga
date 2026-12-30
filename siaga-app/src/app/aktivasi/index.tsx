import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { WarningCircleIcon } from 'phosphor-react-native/src/icons/WarningCircle';
import { Colors, Layout, Type } from '@/constants/theme';
import { MOCK_OFFICER } from '@/data/mock';
import { Judul } from '@/components/ui/Judul';
import { Langkah } from '@/components/ui/Langkah';
import { LembarQR } from '@/components/scan/LembarQR';
import { Tombol } from '@/components/ui/Tombol';

/**
 * Layar 24 (Aktivasi, tunjukkan QR kunci publik) & 27 (Kunci habis, perpanjang).
 */
export default function AktivasiIndexScreen() {
  const router = useRouter();
  const [expiredMode, setExpiredMode] = useState(false);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Judul
        title={expiredMode ? 'Perpanjang kunci' : 'Aktivasi petugas'}
        right={
          <Text
            style={styles.toggle}
            onPress={() => setExpiredMode((v) => !v)}
          >
            {expiredMode ? 'Baru' : 'Habis'}
          </Text>
        }
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {expiredMode ? (
          <View style={styles.expiredBanner}>
            <WarningCircleIcon size={20} weight="fill" color={Colors.crimson} />
            <Text style={styles.expiredText}>
              Kunci petugas berakhir 31 Des 10.00. Tunjukkan QR ini ke admin BPBD untuk memperpanjang 7 hari.
            </Text>
          </View>
        ) : (
          <Langkah current={1} total={2} label="Langkah 1 dari 2 • Tunjukkan ke admin BPBD" />
        )}

        <LembarQR
          title="KUNCI PUBLIK HP PETUGAS"
          payload="SIAGAK1.7C1E40B9D25A93F6SIAGAPUBLICKEYBANDUNG"
          signed={false}
          codeText={MOCK_OFFICER.deviceCode}
          caption="Cocokkan 16 digit kode HP ini dengan layar admin BPBD sebelum sertifikat diterbitkan."
        />

        <View style={styles.actions}>
          <Tombol
            label="Lanjut scan sertifikat dari admin"
            onPress={() => router.push('/aktivasi/scan')}
            variant="utama"
          />
          <Tombol
            label="Masuk mode petugas (contoh aktif)"
            onPress={() => router.replace('/petugas')}
            variant="garis"
            size="kecil"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.canvas,
  },
  toggle: {
    ...Type.tab,
    color: Colors.blue,
  },
  scroll: {
    padding: Layout.formMargin,
    gap: 14,
    paddingBottom: 28,
  },
  expiredBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.crimsonBg,
    borderRadius: Layout.controlRadius,
    borderWidth: 1,
    borderColor: Colors.crimson,
    padding: 12,
  },
  expiredText: {
    ...Type.smB,
    color: Colors.crimson,
    flex: 1,
  },
  actions: {
    gap: 8,
  },
});
