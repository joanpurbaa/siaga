import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { XIcon } from 'phosphor-react-native/src/icons/X';
import { FlashlightIcon } from 'phosphor-react-native/src/icons/Flashlight';
import { QrCodeIcon } from 'phosphor-react-native/src/icons/QrCode';
import { CheckIcon } from 'phosphor-react-native/src/icons/Check';
import { InfoIcon } from 'phosphor-react-native/src/icons/Info';
import { ShieldCheckIcon } from 'phosphor-react-native/src/icons/ShieldCheck';
import { Colors, Layout, Type } from '@/constants/theme';
import { Tombol } from '@/components/ui/Tombol';
import { HasilLayar } from '@/components/ui/HasilLayar';

type ScanState = 'scanning' | 'partial' | 'accepted' | 'rejected';

/**
 * Layar 07, 07b (3 dari 5), 08 (diterima), 08b (ditolak) — mengikuti FigCraft.
 */
export default function ScanQRScreen() {
  const router = useRouter();
  const [state, setState] = useState<ScanState>('partial');

  if (state === 'accepted') {
    return (
      <HasilLayar
        tone="teal"
        title="Data resmi diterima"
        subtitle="Paket 421 dari BPBD Kota Bandung. Tanda tangan sah."
        details={
          <View style={styles.resultList}>
            <View style={styles.resultRow}>
              <Text style={styles.resultNum}>2</Text>
              <Text style={styles.resultLabel}>titik baru</Text>
            </View>
            <View style={styles.resultDivider} />
            <View style={styles.resultRow}>
              <Text style={styles.resultNum}>1</Text>
              <Text style={styles.resultLabel}>status diperbarui</Text>
            </View>
            <View style={styles.resultDivider} />
            <View style={styles.resultRow}>
              <Text style={styles.resultNum}>1</Text>
              <Text style={styles.resultLabel}>zona bahaya baru</Text>
            </View>
          </View>
        }
        primaryLabel="Lihat di peta"
        onPrimary={() => router.replace('/(tabs)/peta')}
        secondaryLabel="Scan QR lain"
        onSecondary={() => setState('scanning')}
      />
    );
  }

  if (state === 'rejected') {
    return (
      <HasilLayar
        tone="crimson"
        title="QR ditolak"
        subtitle="Tanda tangan tidak cocok dengan kunci resmi BPBD Kota Bandung. Data lama tetap aman dipakai."
        primaryLabel="Scan ulang"
        onPrimary={() => setState('scanning')}
        secondaryLabel="Kembali"
        onSecondary={() => router.back()}
      />
    );
  }

  const collected = state === 'partial' ? 3 : 0;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Bilah atas navy */}
      <View style={styles.topBar}>
        <Pressable
          onPress={() => router.back()}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Tutup"
          style={styles.topBtn}
        >
          <XIcon size={24} weight="bold" color={Colors.white} />
        </Pressable>
        <Text style={styles.topTitle}>Scan QR posko</Text>
        <View style={styles.topBtn}>
          <FlashlightIcon size={22} weight="fill" color={Colors.white} />
        </View>
      </View>

      {/* Area kamera gelap dengan bingkai oranye */}
      <View style={styles.viewfinder}>
        <View style={styles.qrTarget}>
          <QrCodeIcon size={88} weight="fill" color={Colors.white} />
          <Text style={styles.camHint}>
            {collected > 0 ? `QR ${collected} dari 5` : 'Arahkan ke QR posko'}
          </Text>
        </View>
      </View>

      {/* Sheet putih bawah */}
      <SafeAreaView edges={['bottom']} style={styles.sheetSafe}>
        <View style={styles.sheet}>
          <Text style={styles.sheetTitle}>
            {collected} dari 5 QR terbaca
          </Text>
          <Text style={styles.sheetSub}>
            Arahkan kamera ke QR {collected < 5 ? `${collected + 1} atau 5` : 'lain'}.
          </Text>

          <View style={styles.partsRow}>
            {[1, 2, 3, 4, 5].map((num) => {
              const done = num <= collected;
              return (
                <View
                  key={num}
                  style={[styles.partBox, done && styles.partBoxDone]}
                >
                  {done ? (
                    <CheckIcon size={22} weight="bold" color={Colors.white} />
                  ) : (
                    <Text style={styles.partNum}>{num}</Text>
                  )}
                </View>
              );
            })}
          </View>

          <View style={styles.noteRow}>
            <InfoIcon size={18} weight="fill" color={Colors.text2} />
            <Text style={styles.noteText}>
              Bagian yang sudah terbaca tetap tersimpan kalau kamu menutup layar ini.
            </Text>
          </View>

          <View style={styles.noteRow}>
            <ShieldCheckIcon size={18} weight="fill" color={Colors.text2} />
            <Text style={styles.noteText}>
              Tanda tangan diperiksa setelah semua bagian lengkap.
            </Text>
          </View>

          <View style={styles.simActions}>
            <Tombol
              label="Simulasi 5/5 diterima (Ed25519 sah)"
              onPress={() => setState('accepted')}
              variant="aman"
              size="kecil"
            />
            <Tombol
              label="Simulasi QR palsu (ditolak)"
              onPress={() => setState('rejected')}
              variant="garisBahaya"
              size="kecil"
            />
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.navy,
  },
  topBar: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.formMargin,
  },
  topBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topTitle: {
    ...Type.h2,
    color: Colors.white,
  },
  viewfinder: {
    flex: 1,
    backgroundColor: Colors.navy2,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  qrTarget: {
    width: 210,
    height: 210,
    borderRadius: Layout.boardRadius,
    borderWidth: 4,
    borderColor: Colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'rgba(12, 26, 62, 0.45)',
  },
  camHint: {
    ...Type.smB,
    color: Colors.white,
  },
  sheetSafe: {
    backgroundColor: Colors.surface,
  },
  sheet: {
    backgroundColor: Colors.surface,
    padding: Layout.formMargin,
    gap: 12,
  },
  sheetTitle: {
    ...Type.h1,
    color: Colors.text,
  },
  sheetSub: {
    ...Type.body,
    color: Colors.text2,
    marginTop: -6,
  },
  partsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  partBox: {
    flex: 1,
    height: 54,
    borderRadius: Layout.controlRadius,
    borderWidth: 1.5,
    borderColor: Colors.inputLine,
    backgroundColor: Colors.subtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  partBoxDone: {
    backgroundColor: Colors.blue,
    borderColor: Colors.blue,
  },
  partNum: {
    ...Type.h2,
    color: Colors.text,
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  noteText: {
    ...Type.sm,
    color: Colors.text2,
    flex: 1,
  },
  simActions: {
    gap: 6,
    marginTop: 4,
  },
  resultList: {
    gap: 8,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 14,
  },
  resultNum: {
    ...Type.disp,
    color: Colors.white,
    width: 32,
  },
  resultLabel: {
    ...Type.title,
    color: Colors.white,
  },
  resultDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.28)',
  },
});
