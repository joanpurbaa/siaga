import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { PathIcon } from 'phosphor-react-native/src/icons/Path';
import { Colors, Layout, Type } from '@/constants/theme';
import { useSiagaData } from '@/features/use-siaga-state';
import { Logo } from '@/components/ui/Logo';
import { Status } from '@/components/ui/Status';
import { PitaArahan } from '@/components/ui/PitaArahan';
import { Papan } from '@/components/ui/Papan';
import { Panah } from '@/components/ui/Panah';
import { Tombol } from '@/components/ui/Tombol';
import { UbinKategori } from '@/components/ui/UbinKategori';

function splitDist(label: string) {
  const parts = label.trim().split(/\s+/);
  return {
    num: parts[0] ?? label,
    unit: parts[1] ?? '',
  };
}

/**
 * Layar 02: Arah (halaman depan Warga) — mengikuti FigCraft frame 1649.
 */
export default function ArahScreen() {
  const router = useRouter();
  const { points, primaryShelter, announcements, pkg } = useSiagaData();

  const activeAnnouncement = announcements[0];

  const cas = points.find((p) => p.cat === 'cas');
  const toilet = points.find((p) => p.cat === 'toilet');
  const medis = points.find((p) => p.cat === 'medis');
  const air = points.find((p) => p.cat === 'air');
  const bahaya = points.find((p) => p.cat === 'bahaya');
  const ungsiJauh = points.find((p) => p.id === 'ungsi-gasibu') ?? primaryShelter;

  const row1 = [cas, toilet, medis].filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );
  const row2 = [air, bahaya, ungsiJauh].filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Header atas: Logo 32 + Siaga + Status Siap offline */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <Logo size={32} />
            <Text style={styles.brandTitle}>Siaga</Text>
          </View>
          <Status status="ada" label="Siap offline" />
        </View>

        {/* Pita arahan resmi penuh selebar layar */}
        {activeAnnouncement ? (
          <PitaArahan
            level={activeAnnouncement.level}
            text={activeAnnouncement.short}
            variant="banner"
            onPress={() => router.push('/(tabs)/sos')}
          />
        ) : null}

        {/* Papan arah utama */}
        <View style={styles.boardWrap}>
          <Papan tone="blue" innerStyle={styles.boardInner}>
            <View style={styles.directionRow}>
              <Panah
                angleDeg={primaryShelter.bearingDeg}
                size={84}
                tone="white"
              />
              <View style={styles.distCol}>
                <Text style={styles.megaDist} numberOfLines={1}>
                  {primaryShelter.distanceLabel}
                </Text>
                <Text style={styles.walkTime} numberOfLines={1}>
                  {primaryShelter.compassLabel}, {primaryShelter.walkMinutes} menit jalan kaki
                </Text>
              </View>
            </View>

            <Pressable
              onPress={() => router.push(`/titik/${primaryShelter.id}`)}
              accessibilityRole="button"
              accessibilityLabel={`Lihat detail ${primaryShelter.name}`}
              style={styles.placeBox}
            >
              <Text style={styles.placeName} numberOfLines={2}>
                Posko Pengungsian {primaryShelter.short}
              </Text>
              <Text style={styles.placeStatus} numberOfLines={1}>
                Tersedia, sisa 170 dari 400 tempat
              </Text>
            </Pressable>

            <Tombol
              label="Tunjukkan jalan"
              onPress={() => router.push(`/jalan/${primaryShelter.id}`)}
              variant="utama"
              icon={<PathIcon size={20} weight="bold" color={Colors.navy} />}
            />
          </Papan>
        </View>

        {/* Di sekitarmu: 3 kolom x 2 baris */}
        <View style={styles.tilesSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Di sekitarmu</Text>
            <Pressable onPress={() => router.push('/(tabs)/peta')}>
              <Text style={styles.sectionLink}>
                Lihat {pkg.pointCount} titik
              </Text>
            </Pressable>
          </View>

          <View style={styles.tileRow}>
            {row1.map((pt) => {
              const d = splitDist(pt.distanceLabel);
              return (
                <UbinKategori
                  key={pt.id}
                  category={pt.cat}
                  distanceValue={d.num}
                  distanceUnit={d.unit}
                  onPress={() => router.push(`/titik/${pt.id}`)}
                />
              );
            })}
          </View>

          <View style={styles.tileRow}>
            {row2.map((pt) => {
              const d = splitDist(pt.distanceLabel);
              return (
                <UbinKategori
                  key={pt.id}
                  category={pt.cat}
                  distanceValue={d.num}
                  distanceUnit={d.unit}
                  onPress={() => router.push(`/titik/${pt.id}`)}
                />
              );
            })}
          </View>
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
    paddingBottom: 16,
    gap: 12,
  },
  header: {
    height: 48,
    paddingHorizontal: Layout.formMargin,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandTitle: {
    ...Type.h1,
    fontSize: 28,
    lineHeight: 32,
    color: Colors.text,
  },
  boardWrap: {
    paddingHorizontal: Layout.screenMargin,
  },
  boardInner: {
    gap: 12,
  },
  directionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  distCol: {
    flex: 1,
    gap: 2,
  },
  megaDist: {
    ...Type.mega,
    fontSize: 76,
    lineHeight: 74,
    color: Colors.white,
  },
  walkTime: {
    ...Type.smB,
    color: Colors.white,
  },
  placeBox: {
    gap: 2,
  },
  placeName: {
    ...Type.h2,
    color: Colors.white,
  },
  placeStatus: {
    ...Type.sm,
    color: Colors.onBlue,
  },
  tilesSection: {
    paddingHorizontal: Layout.screenMargin,
    gap: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  sectionTitle: {
    ...Type.h2,
    color: Colors.text,
  },
  sectionLink: {
    ...Type.smB,
    color: Colors.blue,
  },
  tileRow: {
    flexDirection: 'row',
    gap: 8,
  },
});
