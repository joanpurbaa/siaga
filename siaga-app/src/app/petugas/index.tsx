import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ShieldCheckIcon } from 'phosphor-react-native/src/icons/ShieldCheck';
import { SignOutIcon } from 'phosphor-react-native/src/icons/SignOut';
import { Colors, Layout, Type, type StatusKey } from '@/constants/theme';
import { useSiagaData } from '@/features/use-siaga-state';
import { PilihanStatus } from '@/components/ui/PilihanStatus';
import { TombolAngka } from '@/components/ui/TombolAngka';
import { Isian } from '@/components/ui/Isian';
import { Tombol } from '@/components/ui/Tombol';

/**
 * Layar 20: Posko saya (perbarui status, jumlah orang, catatan maks 120 karakter).
 */
export default function PoskoSayaScreen() {
  const router = useRouter();
  const { officer, setSubmissions } = useSiagaData();
  const [status, setStatus] = useState<Extract<StatusKey, 'ada' | 'hampir' | 'penuh'>>('hampir');
  const [occupancy, setOccupancy] = useState(368);
  const [note, setNote] = useState('Air bersih habis, butuh pasokan tambahan.');

  const handleSubmit = () => {
    const labelMap = {
      ada: 'Tersedia',
      hampir: 'Hampir penuh',
      penuh: 'Penuh',
    } as const;
    setSubmissions((prev) => [
      {
        id: `sub-${Date.now()}`,
        time: 'Baru saja',
        title: `${officer.postName} — ${labelMap[status]}`,
        summary: `Terisi ${occupancy}/400. ${note || 'Tanpa catatan.'}`,
        delivery: 'tunggu',
        deliveryLabel: 'Menunggu HP relawan',
      },
      ...prev,
    ]);
    router.push('/petugas/qr');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Bilah identitas mode petugas */}
      <View style={styles.officerBar}>
        <View style={styles.officerInfo}>
          <ShieldCheckIcon size={18} weight="fill" color={Colors.orange} />
          <Text style={styles.officerText} numberOfLines={1}>
            {officer.name} • Berlaku s.d. {officer.validUntil}
          </Text>
        </View>
        <Text
          style={styles.exitLink}
          onPress={() => router.replace('/(tabs)/sos')}
        >
          Warga
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.head}>
          <Text style={styles.postTag}>POSKO SAYA</Text>
          <Text style={styles.postTitle}>{officer.postName}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Status posko</Text>
          <PilihanStatus value={status} onChange={setStatus} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Jumlah pengungsi</Text>
          <TombolAngka value={occupancy} max={400} onChange={setOccupancy} />
        </View>

        <Isian
          label="Catatan lapangan"
          value={note}
          onChangeText={setNote}
          placeholder="Mis. Air bersih habis, butuh selimut"
          multiline
          maxLength={120}
        />

        <View style={styles.actions}>
          <Tombol
            label="Tanda tangani & buat QR"
            onPress={handleSubmit}
            variant="utama"
          />
          <Tombol
            label="Kembali ke tampilan warga"
            onPress={() => router.replace('/(tabs)')}
            variant="teks"
            size="kecil"
            icon={<SignOutIcon size={18} weight="fill" color={Colors.blue} />}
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
  officerBar: {
    backgroundColor: Colors.navy,
    paddingHorizontal: Layout.screenMargin,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  officerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  officerText: {
    ...Type.smB,
    color: Colors.white,
    flex: 1,
  },
  exitLink: {
    ...Type.smB,
    color: Colors.orange,
  },
  scroll: {
    padding: Layout.formMargin,
    gap: 16,
    paddingBottom: 28,
  },
  head: {
    gap: 2,
  },
  postTag: {
    ...Type.tab,
    color: Colors.blue,
    letterSpacing: 0.5,
  },
  postTitle: {
    ...Type.h1,
    color: Colors.text,
  },
  section: {
    gap: 6,
  },
  sectionLabel: {
    ...Type.smB,
    color: Colors.text,
  },
  actions: {
    gap: 8,
    marginTop: 4,
  },
});
