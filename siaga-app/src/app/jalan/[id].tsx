import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeftIcon } from 'phosphor-react-native/src/icons/ArrowLeft';
import { CrosshairIcon } from 'phosphor-react-native/src/icons/Crosshair';
import { CheckCircleIcon } from 'phosphor-react-native/src/icons/CheckCircle';
import { WarningIcon } from 'phosphor-react-native/src/icons/Warning';
import { ArrowsOutSimpleIcon } from 'phosphor-react-native/src/icons/ArrowsOutSimple';
import { Colors, Layout, Shadow, Type } from '@/constants/theme';
import { useSiagaData } from '@/features/use-siaga-state';
import { Panah } from '@/components/ui/Panah';
import { PetaBandung } from '@/components/peta/PetaBandung';
import { Tombol } from '@/components/ui/Tombol';
import { TombolIkon } from '@/components/ui/TombolIkon';

/**
 * Layar 06 (Tunjukkan jalan) & 06b (Sudah dekat) — mengikuti FigCraft frame 2561.
 */
export default function JalanScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { points } = useSiagaData();
  const [arrived, setArrived] = useState(false);

  const target = points.find((p) => p.id === id) ?? points[0];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header navigasi biru penuh */}
      <View style={[styles.navBoard, arrived && styles.navBoardArrived]}>
        <View style={styles.topRow}>
          <Pressable
            onPress={() => router.back()}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Kembali"
            style={styles.backBtn}
          >
            <ArrowLeftIcon size={24} weight="bold" color={Colors.white} />
          </Pressable>
          <Pressable
            onPress={() => setArrived((v) => !v)}
            style={styles.gpsBadge}
          >
            <CrosshairIcon size={16} weight="bold" color={Colors.white} />
            <Text style={styles.gpsText}>
              {arrived ? 'Simulasi jarak jauh' : 'GPS tiap 5 detik'}
            </Text>
          </Pressable>
        </View>

        {arrived ? (
          <View style={styles.arrivedBox}>
            <CheckCircleIcon size={40} weight="fill" color={Colors.tealBg} />
            <Text style={styles.arrivedTitle}>Sudah dekat (~35 m)</Text>
            <Text style={styles.arrivedSub}>
              {target.name} ada di depan kamu. Masuk lewat gerbang selatan.
            </Text>
          </View>
        ) : (
          <View style={styles.dirBody}>
            <View style={styles.dirMain}>
              <Panah angleDeg={target.bearingDeg} size={72} tone="white" />
              <View style={styles.distCol}>
                <Text style={styles.megaNav} numberOfLines={1}>
                  {target.distanceLabel}
                </Text>
                <Text style={styles.navWalk} numberOfLines={1}>
                  {target.compassLabel}, {target.walkMinutes ?? 12} menit
                </Text>
              </View>
            </View>
            <Text style={styles.destLine} numberOfLines={1}>
              Ke {target.name}
            </Text>
          </View>
        )}
      </View>

      {/* Peta rute penuh */}
      <View style={styles.mapWrap}>
        <PetaBandung
          points={points}
          selectedId={target.id}
          routeTarget={target}
          height={460}
        />
        <View style={[styles.recenterBtn, Shadow.floating]}>
          <TombolIkon
            onPress={() => router.push('/hemat')}
            size={44}
            tone="surface"
            accessibilityLabel="Mode hemat baterai"
            icon={<ArrowsOutSimpleIcon size={20} weight="bold" color={Colors.navy} />}
          />
        </View>
      </View>

      {/* Footer putih tetap */}
      <SafeAreaView edges={['bottom']} style={styles.footerSafe}>
        <View style={styles.footer}>
          <View style={styles.warnRow}>
            <WarningIcon size={18} weight="fill" color={Colors.brown} />
            <Text style={styles.warnText} numberOfLines={1}>
              Rute menghindari bangunan retak Jl. Sumatra
            </Text>
          </View>
          <Tombol
            label={arrived ? 'Kembali ke papan arah' : 'Saya sudah sampai'}
            onPress={() =>
              arrived ? router.replace('/(tabs)') : setArrived(true)
            }
            variant="utama"
            icon={<CheckCircleIcon size={20} weight="fill" color={Colors.navy} />}
          />
        </View>
      </SafeAreaView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.blue,
  },
  navBoard: {
    backgroundColor: Colors.blue,
    paddingHorizontal: Layout.formMargin,
    paddingBottom: 14,
    gap: 10,
  },
  navBoardArrived: {
    backgroundColor: Colors.navy,
  },
  topRow: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 44,
    height: 44,
    justifyContent: 'center',
  },
  gpsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  gpsText: {
    ...Type.smB,
    color: Colors.white,
  },
  dirBody: {
    gap: 6,
  },
  dirMain: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  distCol: {
    flex: 1,
  },
  megaNav: {
    ...Type.megaNav,
    fontSize: 82,
    lineHeight: 78,
    color: Colors.white,
  },
  navWalk: {
    ...Type.h2,
    color: Colors.onBlue,
  },
  destLine: {
    ...Type.h2,
    color: Colors.white,
  },
  arrivedBox: {
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
  },
  arrivedTitle: {
    ...Type.h1,
    color: Colors.white,
  },
  arrivedSub: {
    ...Type.body,
    color: Colors.onBlue,
    textAlign: 'center',
  },
  mapWrap: {
    flex: 1,
    position: 'relative',
    backgroundColor: Colors.map.land,
  },
  recenterBtn: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    borderRadius: Layout.controlRadius,
  },
  footerSafe: {
    backgroundColor: Colors.surface,
  },
  footer: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Layout.formMargin,
    paddingVertical: 12,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.line,
  },
  warnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  warnText: {
    ...Type.smB,
    color: Colors.text,
    flex: 1,
  },
});
