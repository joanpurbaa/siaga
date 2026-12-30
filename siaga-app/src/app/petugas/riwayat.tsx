import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { QrCodeIcon } from 'phosphor-react-native/src/icons/QrCode';
import { Colors, Layout, Type } from '@/constants/theme';
import { useSiagaData } from '@/features/use-siaga-state';
import { Status } from '@/components/ui/Status';
import { Tombol } from '@/components/ui/Tombol';

/**
 * Layar 23: Riwayat kiriman petugas (menunggu dan sampai).
 */
export default function RiwayatPetugasScreen() {
  const router = useRouter();
  const { submissions } = useSiagaData();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Riwayat kiriman</Text>

        <View style={styles.list}>
          {submissions.map((sub) => (
            <View key={sub.id} style={styles.card}>
              <View style={styles.cardTop}>
                <Status
                  status={sub.delivery === 'sudah' ? 'ada' : 'tunggu'}
                  label={sub.deliveryLabel}
                />
                <Text style={styles.time}>{sub.time}</Text>
              </View>
              <Text style={styles.cardTitle}>{sub.title}</Text>
              <Text style={styles.cardSummary}>{sub.summary}</Text>
              <Tombol
                label="Tampilkan QR lagi"
                onPress={() => router.push('/petugas/qr')}
                variant="garis"
                size="kecil"
                icon={<QrCodeIcon size={16} weight="fill" color={Colors.text} />}
              />
            </View>
          ))}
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
  scroll: {
    padding: Layout.formMargin,
    gap: 14,
    paddingBottom: 28,
  },
  title: {
    ...Type.h1,
    color: Colors.text,
  },
  list: {
    gap: 10,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.controlRadius,
    borderWidth: 1,
    borderColor: Colors.line,
    padding: 14,
    gap: 8,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  time: {
    ...Type.sm,
    color: Colors.text2,
  },
  cardTitle: {
    ...Type.title,
    color: Colors.text,
  },
  cardSummary: {
    ...Type.body,
    color: Colors.text2,
  },
});
