import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowRightIcon } from 'phosphor-react-native/src/icons/ArrowRight';
import { CheckCircleIcon } from 'phosphor-react-native/src/icons/CheckCircle';
import { HourglassIcon } from 'phosphor-react-native/src/icons/Hourglass';
import { Colors, Layout, Type } from '@/constants/theme';
import { useSiagaData } from '@/features/use-siaga-state';
import { Logo } from '@/components/ui/Logo';
import { Papan } from '@/components/ui/Papan';
import { Tombol } from '@/components/ui/Tombol';
import { PetaBandung } from '@/components/peta/PetaBandung';

/**
 * Layar 01 & 01b: Persiapan mengunduh peta offline — mengikuti FigCraft frame 1517.
 */
export default function OnboardingScreen() {
  const router = useRouter();
  const { points } = useSiagaData();
  const [ready, setReady] = useState(false);
  const progress = ready ? 100 : 64;
  const filledBlocks = Math.round((progress / 100) * 10);

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.mapBackdrop}>
          <PetaBandung points={points.slice(0, 3)} height={180} />
        </View>

        <View style={styles.boardWrap}>
          <Papan tone="blue">
            <View style={styles.boardContent}>
              <View style={styles.brandRow}>
                <Logo size={36} />
                <Text style={styles.brandName}>Siaga</Text>
              </View>
              <Text style={styles.heroTitle}>
                Siapkan HP sebelum sinyal hilang
              </Text>
            </View>
          </Papan>
        </View>

        <View style={styles.body}>
          <View style={styles.pctRow}>
            <Text style={styles.pct}>{progress}%</Text>
            <View style={styles.pctCol}>
              <Text style={styles.pctTitle}>
                {ready ? 'Siap offline' : 'Mengunduh peta'}
              </Text>
              <Text style={styles.pctSub}>
                {ready
                  ? 'Semua data siap dipakai tanpa internet.'
                  : 'Butuh sinyal sekali ini saja.'}
              </Text>
            </View>
          </View>

          <View style={styles.blockRow}>
            {Array.from({ length: 10 }).map((_, idx) => (
              <View
                key={idx}
                style={[
                  styles.block,
                  {
                    backgroundColor:
                      idx < filledBlocks ? Colors.blue : Colors.line,
                  },
                ]}
              />
            ))}
          </View>

          <View style={styles.checklist}>
            <View style={styles.checkItem}>
              <CheckCircleIcon size={22} weight="fill" color={Colors.teal} />
              <View style={styles.checkText}>
                <Text style={styles.checkTitle}>Lokasi rumah</Text>
                <Text style={styles.checkSub}>Kota Bandung, dari GPS</Text>
              </View>
            </View>

            <View style={styles.checkItem}>
              <CheckCircleIcon size={22} weight="fill" color={Colors.teal} />
              <View style={styles.checkText}>
                <Text style={styles.checkTitle}>Kunci publik BPBD</Text>
                <Text style={styles.checkSub}>Tertanam di aplikasi</Text>
              </View>
            </View>

            <View style={styles.checkItem}>
              <CheckCircleIcon size={22} weight="fill" color={Colors.teal} />
              <View style={styles.checkText}>
                <Text style={styles.checkTitle}>21 titik resmi</Text>
                <Text style={styles.checkSub}>
                  Paket 420, tanda tangan sah
                </Text>
              </View>
            </View>

            <View style={styles.checkItem}>
              {ready ? (
                <CheckCircleIcon size={22} weight="fill" color={Colors.teal} />
              ) : (
                <HourglassIcon
                  size={22}
                  weight="fill"
                  color={Colors.orangeText}
                />
              )}
              <View style={styles.checkText}>
                <Text style={styles.checkTitle}>Peta 15 km sekitar rumah</Text>
                <Text style={styles.checkSub}>
                  {ready
                    ? '30 MB tersimpan di HP ini'
                    : '19 dari 30 MB, lanjut sendiri kalau terputus'}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        {ready ? (
          <Tombol
            label="Buka Siaga"
            onPress={() => router.replace('/(tabs)')}
            variant="utama"
          />
        ) : (
          <>
            <Tombol
              label="Simulasikan selesai (100%)"
              onPress={() => setReady(true)}
              variant="biru"
              size="kecil"
            />
            <Tombol
              label="Lanjut tanpa peta dulu"
              onPress={() => router.replace('/(tabs)')}
              variant="garis"
              icon={<ArrowRightIcon size={18} weight="bold" color={Colors.text} />}
            />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.canvas,
  },
  scroll: {
    paddingBottom: 20,
  },
  mapBackdrop: {
    height: 150,
    overflow: 'hidden',
    opacity: 0.75,
  },
  boardWrap: {
    marginTop: -64,
    paddingHorizontal: Layout.screenMargin,
  },
  boardContent: {
    gap: 10,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandName: {
    ...Type.h1,
    color: Colors.white,
  },
  heroTitle: {
    ...Type.h1,
    color: Colors.white,
  },
  body: {
    paddingHorizontal: Layout.formMargin,
    paddingTop: 18,
    gap: 14,
  },
  pctRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  pct: {
    ...Type.mega,
    fontSize: 64,
    lineHeight: 64,
    color: Colors.blue,
  },
  pctCol: {
    flex: 1,
    gap: 2,
  },
  pctTitle: {
    ...Type.h2,
    color: Colors.text,
  },
  pctSub: {
    ...Type.body,
    color: Colors.text2,
  },
  blockRow: {
    flexDirection: 'row',
    gap: 4,
  },
  block: {
    flex: 1,
    height: 10,
    borderRadius: 2,
  },
  checklist: {
    gap: 14,
    paddingTop: 4,
  },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  checkText: {
    flex: 1,
    gap: 1,
  },
  checkTitle: {
    ...Type.title,
    color: Colors.text,
  },
  checkSub: {
    ...Type.sm,
    color: Colors.text2,
  },
  footer: {
    paddingHorizontal: Layout.formMargin,
    paddingVertical: 12,
    gap: 8,
    backgroundColor: Colors.canvas,
  },
});
