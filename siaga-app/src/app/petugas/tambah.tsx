import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { CategoryMeta, Colors, Layout, Type, type CategoryKey } from '@/constants/theme';
import { useSiagaData } from '@/features/use-siaga-state';
import { PetaBandung } from '@/components/peta/PetaBandung';
import { Piktogram } from '@/components/ui/Piktogram';
import { Isian } from '@/components/ui/Isian';
import { Tombol } from '@/components/ui/Tombol';

const CATEGORIES: CategoryKey[] = ['ungsi', 'air', 'medis', 'toilet', 'cas', 'bahaya'];

/**
 * Layar 21: Tambah titik baru (pin tetap di tengah, peta digeser).
 */
export default function TambahTitikScreen() {
  const router = useRouter();
  const { points, setSubmissions } = useSiagaData();
  const [cat, setCat] = useState<CategoryKey>('air');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');

  const valid = name.trim().length > 0;

  const handleSave = () => {
    if (!valid) return;
    setSubmissions((prev) => [
      {
        id: `sub-${Date.now()}`,
        time: 'Baru saja',
        title: `Titik baru: ${name.trim()}`,
        summary: `${CategoryMeta[cat].label}${cat === 'bahaya' ? ' (radius tetap 100 m)' : ''}. ${note.trim()}`,
        delivery: 'tunggu',
        deliveryLabel: 'Menunggu HP relawan',
      },
      ...prev,
    ]);
    router.push('/petugas/qr');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Tambah titik baru</Text>

        <View style={styles.mapCard}>
          <PetaBandung points={points} showCenterPin height={220} />
          <Text style={styles.mapHint}>
            Geser peta agar bidikan tepat di lokasi titik
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Kategori</Text>
          <View style={styles.catGrid}>
            {CATEGORIES.map((c) => {
              const selected = cat === c;
              const meta = CategoryMeta[c];
              return (
                <Pressable
                  key={c}
                  onPress={() => setCat(c)}
                  style={[styles.catChip, selected && styles.catChipSelected]}
                >
                  <Piktogram category={c} size={28} />
                  <Text style={styles.catLabel} numberOfLines={1}>
                    {meta.shortLabel}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Isian
          label="Nama titik"
          value={name}
          onChangeText={setName}
          placeholder="Mis. Dapur Umum Istiqamah"
          maxLength={60}
        />

        <Isian
          label="Catatan (opsional)"
          value={note}
          onChangeText={setNote}
          placeholder={
            cat === 'bahaya'
              ? 'Zona bahaya otomatis memakai radius 100 m'
              : 'Info akses atau jam layanan'
          }
          multiline
          maxLength={120}
        />

        <Tombol
          label={valid ? 'Simpan & buat QR kiriman' : 'Isi nama titik dulu'}
          onPress={handleSave}
          variant={valid ? 'utama' : 'kunci'}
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
  title: {
    ...Type.h1,
    color: Colors.text,
  },
  mapCard: {
    borderRadius: Layout.boardRadius,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.line,
    backgroundColor: Colors.surface,
  },
  mapHint: {
    ...Type.smB,
    color: Colors.text2,
    padding: 8,
    textAlign: 'center',
  },
  section: {
    gap: 6,
  },
  label: {
    ...Type.smB,
    color: Colors.text,
  },
  catGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  catChip: {
    width: '31%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.surface,
    borderRadius: Layout.controlRadius,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 8,
    minHeight: 44,
  },
  catChipSelected: {
    backgroundColor: Colors.blueBg,
    borderColor: Colors.blue,
  },
  catLabel: {
    ...Type.smB,
    color: Colors.text,
    flex: 1,
  },
});
