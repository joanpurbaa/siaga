import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  SectionList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { WarningCircleIcon } from 'phosphor-react-native/src/icons/WarningCircle';
import { CrosshairIcon } from 'phosphor-react-native/src/icons/Crosshair';
import { Colors, Layout, Shadow, Type, type CategoryKey } from '@/constants/theme';
import { useSiagaData } from '@/features/use-siaga-state';
import { SakelarTampilan } from '@/components/ui/SakelarTampilan';
import { Cari } from '@/components/ui/Cari';
import { BarisTitik } from '@/components/ui/BarisTitik';
import { KartuTitik } from '@/components/ui/KartuTitik';
import { RelKategori } from '@/components/peta/RelKategori';
import { PetaBandung } from '@/components/peta/PetaBandung';
import { Tombol } from '@/components/ui/Tombol';
import { TombolIkon } from '@/components/ui/TombolIkon';

const FILTER_TABS: { key: CategoryKey | 'semua'; label: string }[] = [
  { key: 'semua', label: 'Semua' },
  { key: 'ungsi', label: 'Pengungsian' },
  { key: 'air', label: 'Air & dapur' },
  { key: 'medis', label: 'Medis' },
  { key: 'toilet', label: 'Toilet' },
  { key: 'cas', label: 'Titik cas' },
  { key: 'bahaya', label: 'Bahaya' },
];

/**
 * Layar 03, 03b, 04, 04b: Peta & Daftar titik bantuan — mengikuti FigCraft.
 */
export default function PetaScreen() {
  const router = useRouter();
  const { points } = useSiagaData();
  const [mode, setMode] = useState<'peta' | 'daftar'>('peta');
  const [category, setCategory] = useState<CategoryKey | 'semua'>('semua');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(points[0]?.id ?? '');
  const [outsideBandung, setOutsideBandung] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return points
      .filter((pt) => (category === 'semua' ? true : pt.cat === category))
      .filter((pt) =>
        q.length === 0
          ? true
          : pt.name.toLowerCase().includes(q) ||
            pt.addr.toLowerCase().includes(q)
      )
      .sort((a, b) => a.distanceMeters - b.distanceMeters);
  }, [points, category, query]);

  const activePoint =
    filtered.find((pt) => pt.id === selectedId) ?? filtered[0] ?? null;

  const sections = useMemo(() => {
    const near = filtered.filter((p) => (p.walkMinutes ?? 0) <= 15);
    const far = filtered.filter((p) => (p.walkMinutes ?? 0) > 15);
    const result = [];
    if (near.length > 0) {
      result.push({ title: 'Di bawah 15 menit jalan kaki', data: near });
    }
    if (far.length > 0) {
      result.push({ title: 'Lebih jauh', data: far });
    }
    return result;
  }, [filtered]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Baris kontrol atas: Cari + SakelarTampilan */}
      <View style={styles.topBar}>
        <View style={styles.searchWrap}>
          <Cari value={query} onChangeText={setQuery} placeholder="Cari titik" />
        </View>
        <View style={styles.switchWrap}>
          <SakelarTampilan mode={mode} onChange={setMode} />
        </View>
      </View>

      {/* Layar 03b: Pemberitahuan GPS di luar Bandung */}
      {outsideBandung ? (
        <View style={styles.outsideBanner}>
          <WarningCircleIcon size={18} weight="fill" color={Colors.yellowText} />
          <Text style={styles.outsideText}>
            GPS kamu di luar Bandung. Peta menampilkan pusat Kota Bandung sebagai contoh.
          </Text>
        </View>
      ) : null}

      {mode === 'peta' ? (
        <View style={styles.mapArea}>
          <PetaBandung
            points={filtered}
            selectedId={activePoint?.id}
            onSelectPoint={(pt) => setSelectedId(pt.id)}
            height={580}
          />

          <View style={styles.railWrap}>
            <RelKategori selected={category} onSelect={setCategory} />
          </View>

          <View style={[styles.recenterWrap, Shadow.floating]}>
            <TombolIkon
              onPress={() => setOutsideBandung((v) => !v)}
              size={44}
              tone="surface"
              accessibilityLabel="Posisi saya"
              icon={<CrosshairIcon size={22} weight="bold" color={Colors.navy} />}
            />
          </View>

          {filtered.length > 0 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.carousel}
              style={styles.carouselWrap}
            >
              {filtered.map((pt) => (
                <View key={pt.id} style={styles.cardSlot}>
                  <KartuTitik
                    point={pt}
                    onPress={() => router.push(`/titik/${pt.id}`)}
                    onRoute={() => router.push(`/jalan/${pt.id}`)}
                  />
                </View>
              ))}
            </ScrollView>
          ) : null}
        </View>
      ) : (
        <View style={styles.listArea}>
          {/* Tab saring kategori horizontal dengan garis oranye aktif */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterTabs}
            style={styles.filterTabsScroll}
          >
            {FILTER_TABS.map((t) => {
              const active = category === t.key;
              return (
                <Pressable
                  key={t.key}
                  onPress={() => setCategory(t.key)}
                  style={[styles.filterTab, active && styles.filterTabActive]}
                >
                  <Text
                    style={[
                      styles.filterTabText,
                      active && styles.filterTabTextActive,
                    ]}
                  >
                    {t.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {filtered.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyTitle}>Belum ada titik ditemukan</Text>
              <Text style={styles.emptySub}>
                Coba hapus kata kunci atau scan QR posko BPBD untuk memuat paket terbaru.
              </Text>
              <Tombol
                label="Scan QR posko"
                onPress={() => router.push('/scan')}
                variant="biru"
                size="kecil"
              />
            </View>
          ) : (
            <SectionList
              sections={sections}
              keyExtractor={(item) => item.id}
              stickySectionHeadersEnabled={false}
              contentContainerStyle={styles.listContent}
              renderSectionHeader={({ section }) => (
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>{section.title}</Text>
                </View>
              )}
              renderItem={({ item }) => (
                <BarisTitik
                  point={item}
                  onPress={() => router.push(`/titik/${item.id}`)}
                />
              )}
            />
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.canvas,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: Layout.screenMargin,
    paddingVertical: 8,
  },
  searchWrap: {
    flex: 1,
  },
  switchWrap: {
    width: 174,
  },
  outsideBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.yellowBg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.yellow,
    paddingHorizontal: Layout.screenMargin,
    paddingVertical: 8,
  },
  outsideText: {
    ...Type.smB,
    color: Colors.yellowText,
    flex: 1,
  },
  mapArea: {
    flex: 1,
    position: 'relative',
  },
  railWrap: {
    position: 'absolute',
    left: 12,
    top: 12,
  },
  recenterWrap: {
    position: 'absolute',
    right: 12,
    bottom: 164,
    borderRadius: Layout.controlRadius,
  },
  carouselWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 12,
  },
  carousel: {
    paddingHorizontal: 12,
    gap: 10,
  },
  cardSlot: {
    width: 322,
  },
  listArea: {
    flex: 1,
  },
  filterTabsScroll: {
    maxHeight: 44,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  filterTabs: {
    paddingHorizontal: 16,
    gap: 20,
    alignItems: 'center',
  },
  filterTab: {
    height: 44,
    justifyContent: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  filterTabActive: {
    borderBottomColor: Colors.orange,
  },
  filterTabText: {
    ...Type.smB,
    color: Colors.text2,
  },
  filterTabTextActive: {
    color: Colors.blue,
  },
  listContent: {
    paddingBottom: 24,
  },
  sectionHeader: {
    backgroundColor: Colors.canvas,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  sectionTitle: {
    ...Type.h2,
    color: Colors.text,
  },
  emptyBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 10,
  },
  emptyTitle: {
    ...Type.h2,
    color: Colors.text,
    textAlign: 'center',
  },
  emptySub: {
    ...Type.body,
    color: Colors.text2,
    textAlign: 'center',
  },
});
