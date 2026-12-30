import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeftIcon } from 'phosphor-react-native/src/icons/ArrowLeft';
import { ShareNetworkIcon } from 'phosphor-react-native/src/icons/ShareNetwork';
import { WarningIcon } from 'phosphor-react-native/src/icons/Warning';
import { ClockIcon } from 'phosphor-react-native/src/icons/Clock';
import { ForkKnifeIcon } from 'phosphor-react-native/src/icons/ForkKnife';
import { NoteIcon } from 'phosphor-react-native/src/icons/Note';
import { ProhibitIcon } from 'phosphor-react-native/src/icons/Prohibit';
import { PathIcon } from 'phosphor-react-native/src/icons/Path';
import { PhoneIcon } from 'phosphor-react-native/src/icons/Phone';
import { SealCheckIcon } from 'phosphor-react-native/src/icons/SealCheck';
import { MapTrifoldIcon } from 'phosphor-react-native/src/icons/MapTrifold';
import { CategoryMeta, Colors, Layout, Type } from '@/constants/theme';
import { useSiagaData } from '@/features/use-siaga-state';
import { Panah } from '@/components/ui/Panah';
import { Status } from '@/components/ui/Status';
import { KapasitasBar } from '@/components/ui/KapasitasBar';
import { Tombol } from '@/components/ui/Tombol';
import { TombolIkon } from '@/components/ui/TombolIkon';
import { PetaBandung } from '@/components/peta/PetaBandung';

/**
 * Layar 05 (Detail titik) & 05b (Detail zona bahaya) — mengikuti FigCraft frame 2407 & 2498.
 */
export default function DetailTitikScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { points } = useSiagaData();

  const point = points.find((p) => p.id === id) ?? points[0];
  const isHazard = point.cat === 'bahaya';
  const meta = CategoryMeta[point.cat];
  const headerBg = isHazard ? Colors.yellow : Colors.blue;
  const headerFg = isHazard ? Colors.navy : Colors.white;
  const headerSub = isHazard ? Colors.yellowText : Colors.onBlue;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: headerBg }]} edges={['top']}>
      {/* Header penuh atas (biru untuk fasilitas, kuning untuk zona bahaya) */}
      <View style={[styles.headerBlock, { backgroundColor: headerBg }]}>
        <View style={styles.navBar}>
          <Pressable
            onPress={() => router.back()}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Kembali"
            style={styles.navBtn}
          >
            <ArrowLeftIcon size={24} weight="bold" color={headerFg} />
          </Pressable>
          <View style={styles.shareBtn}>
            <ShareNetworkIcon size={18} weight="fill" color={headerFg} />
            <Text style={[styles.shareText, { color: headerFg }]}>Bagikan</Text>
          </View>
        </View>

        <View style={styles.heroRow}>
          <View style={styles.heroLeft}>
            <Text style={[styles.heroTitle, { color: headerFg }]} numberOfLines={2}>
              {point.name}
            </Text>
            <Text style={[styles.heroSub, { color: headerSub }]} numberOfLines={2}>
              {isHazard
                ? `Zona bahaya, radius ${point.radius ?? 100} meter`
                : `${meta.label}, ${point.addr}`}
            </Text>
          </View>

          <View style={styles.heroRight}>
            {isHazard ? (
              <WarningIcon size={44} weight="fill" color={Colors.navy} />
            ) : (
              <Panah angleDeg={point.bearingDeg} size={44} tone="white" />
            )}
            <Text style={[styles.heroDist, { color: headerFg }]} numberOfLines={1}>
              {point.distanceLabel}
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.sheetScroll}
        contentContainerStyle={styles.sheetContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Potongan peta penuh */}
        <PetaBandung points={points} selectedId={point.id} height={172} />

        {/* Isi sheet putih */}
        <View style={styles.whiteBody}>
          {isHazard ? (
            <>
              <Text style={styles.hazardHeading}>Jangan masuk area ini</Text>
              <Text style={styles.hazardDesc}>
                {point.note ??
                  'Dinding gedung retak dan bisa runtuh saat gempa susulan.'}
              </Text>

              <View style={styles.infoRow}>
                <ProhibitIcon size={20} weight="fill" color={Colors.text2} />
                <Text style={styles.infoLabel}>Radius</Text>
                <Text style={styles.infoValue}>
                  {point.radius ?? 100} meter dari titik
                </Text>
              </View>
              <View style={styles.rowDivider} />
              <View style={styles.infoRow}>
                <PathIcon size={20} weight="bold" color={Colors.text2} />
                <Text style={styles.infoLabel}>Rute</Text>
                <Text style={styles.infoValue}>Siaga otomatis memutar</Text>
              </View>
            </>
          ) : (
            <>
              {point.cap ? (
                <View style={styles.capSection}>
                  <View style={styles.capTop}>
                    <Text style={styles.capText}>
                      Terisi {point.cap[0]} dari {point.cap[1]}
                    </Text>
                    <Status status={point.status} label={point.statusLabel} />
                  </View>
                  <KapasitasBar filled={point.cap[0]} total={point.cap[1]} />
                </View>
              ) : (
                <Status status={point.status} label={point.statusLabel} />
              )}

              {point.hours ? (
                <>
                  <View style={styles.rowDivider} />
                  <View style={styles.infoRow}>
                    <ClockIcon size={20} weight="fill" color={Colors.text2} />
                    <Text style={styles.infoLabel}>Jam</Text>
                    <Text style={styles.infoValue}>{point.hours}</Text>
                  </View>
                </>
              ) : null}

              {point.services && point.services.length > 0 ? (
                <>
                  <View style={styles.rowDivider} />
                  <View style={styles.infoRow}>
                    <ForkKnifeIcon size={20} weight="fill" color={Colors.text2} />
                    <Text style={styles.infoLabel}>Layanan</Text>
                    <Text style={styles.infoValue}>
                      {point.services.join(', ')}
                    </Text>
                  </View>
                </>
              ) : null}

              {point.note ? (
                <>
                  <View style={styles.rowDivider} />
                  <View style={styles.infoRow}>
                    <NoteIcon size={20} weight="fill" color={Colors.text2} />
                    <Text style={styles.infoLabel}>Catatan</Text>
                    <Text style={styles.infoValue}>{point.note}</Text>
                  </View>
                </>
              ) : null}
            </>
          )}

          <View style={styles.rowDivider} />
          <View style={styles.sealBlock}>
            <SealCheckIcon size={22} weight="fill" color={Colors.blue} />
            <View>
              <Text style={styles.sealTitle}>Ditandatangani BPBD, paket 421</Text>
              <Text style={styles.sealSub}>Diperbarui {point.updatedAgo}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Footer aksi tetap: zona bahaya hanya Lihat di peta (DS §9) */}
      <SafeAreaView edges={['bottom']} style={styles.footerSafe}>
        <View style={styles.footer}>
          {isHazard ? (
            <Tombol
              label="Lihat di peta"
              onPress={() => router.replace('/(tabs)/peta')}
              variant="biru"
              style={styles.fullBtn}
              icon={<MapTrifoldIcon size={20} weight="fill" color={Colors.white} />}
            />
          ) : (
            <>
              <Tombol
                label="Tunjukkan jalan"
                onPress={() => router.push(`/jalan/${point.id}`)}
                variant="utama"
                style={styles.fullBtn}
                icon={<PathIcon size={20} weight="bold" color={Colors.navy} />}
              />
              <TombolIkon
                onPress={() => Linking.openURL('tel:112').catch(() => {})}
                size={52}
                tone="surface"
                bordered
                accessibilityLabel="Telepon darurat 112"
                icon={<PhoneIcon size={22} weight="fill" color={Colors.navy} />}
              />
            </>
          )}
        </View>
      </SafeAreaView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  headerBlock: {
    paddingHorizontal: Layout.formMargin,
    paddingBottom: 16,
    gap: 10,
  },
  navBar: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navBtn: {
    width: 44,
    height: 44,
    justifyContent: 'center',
  },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  shareText: {
    ...Type.smB,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  heroLeft: {
    flex: 1,
    gap: 4,
  },
  heroTitle: {
    ...Type.h1,
  },
  heroSub: {
    ...Type.sm,
  },
  heroRight: {
    alignItems: 'center',
    gap: 4,
  },
  heroDist: {
    ...Type.num,
  },
  sheetScroll: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  sheetContent: {
    paddingBottom: 24,
  },
  whiteBody: {
    padding: Layout.formMargin,
    gap: 12,
    backgroundColor: Colors.surface,
  },
  hazardHeading: {
    ...Type.h2,
    color: Colors.text,
  },
  hazardDesc: {
    ...Type.body,
    color: Colors.text,
  },
  capSection: {
    gap: 8,
  },
  capTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  capText: {
    ...Type.title,
    color: Colors.text,
  },
  rowDivider: {
    height: 1,
    backgroundColor: Colors.line,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  infoLabel: {
    ...Type.sm,
    color: Colors.text2,
    width: 68,
  },
  infoValue: {
    ...Type.bodyB,
    color: Colors.text,
    flex: 1,
  },
  sealBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sealTitle: {
    ...Type.title,
    color: Colors.text,
  },
  sealSub: {
    ...Type.sm,
    color: Colors.text2,
  },
  footerSafe: {
    backgroundColor: Colors.surface,
  },
  footer: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: Layout.formMargin,
    paddingVertical: 12,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.line,
  },
  fullBtn: {
    flex: 1,
  },
});
