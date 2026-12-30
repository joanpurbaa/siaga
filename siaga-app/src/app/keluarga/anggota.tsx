import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Layout } from '@/constants/theme';
import { useSiagaData } from '@/features/use-siaga-state';
import { Judul } from '@/components/ui/Judul';
import { Anggota } from '@/components/keluarga/Anggota';
import { Tombol } from '@/components/ui/Tombol';

/**
 * Layar 18: Daftar anggota grup keluarga.
 */
export default function AnggotaGrupScreen() {
  const router = useRouter();
  const { familyGroup, setHasFamilyGroup } = useSiagaData();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Judul title="Anggota grup" />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.list}>
          {familyGroup.members.map((m) => (
            <Anggota key={m.id} member={m} />
          ))}
        </View>

        <View style={styles.actions}>
          <Tombol
            label="Tambah anggota"
            onPress={() => router.push('/keluarga/tambah')}
            variant="biru"
          />
          <Tombol
            label="Keluar dari grup"
            onPress={() => {
              setHasFamilyGroup(false);
              router.replace('/(tabs)/keluarga');
            }}
            variant="garisBahaya"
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
  scroll: {
    padding: Layout.formMargin,
    gap: 18,
    paddingBottom: 28,
  },
  list: {
    gap: 8,
  },
  actions: {
    gap: 8,
  },
});
