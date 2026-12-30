import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { BatteryMediumIcon } from 'phosphor-react-native/src/icons/BatteryMedium';
import { BluetoothIcon } from 'phosphor-react-native/src/icons/Bluetooth';
import { CrosshairIcon } from 'phosphor-react-native/src/icons/Crosshair';
import { PowerIcon } from 'phosphor-react-native/src/icons/Power';
import { Colors, Layout, Type } from '@/constants/theme';
import { useSiagaData } from '@/features/use-siaga-state';
import { Panah } from '@/components/ui/Panah';
import { Tombol } from '@/components/ui/Tombol';

/**
 * Layar 10: Mode hemat baterai — mengikuti FigCraft frame 2941.
 */
export default function HematScreen() {
  const router = useRouter();
  const { points, primaryShelter } = useSiagaData();
  const [gpsStatus, setGpsStatus] = useState(
    'GPS menyala 5 detik, lalu mati sendiri'
  );

  const others = points
    .filter((p) => p.id !== primaryShelter.id && p.cat !== 'bahaya')
    .slice(0, 3);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.batteryRow}>
          <BatteryMediumIcon size={18} weight="fill" color={Colors.dark.amber} />
          <Text style={styles.batteryText}>
            Baterai 18%, cukup sekitar 31 jam
          </Text>
        </View>

        <View style={styles.heroRow}>
          <Panah angleDeg={primaryShelter.bearingDeg} size={84} tone="amber" />
          <View style={styles.heroCol}>
            <Text style={styles.mega} numberOfLines={1}>
              {primaryShelter.distanceLabel}
            </Text>
            <Text style={styles.compass}>
              {primaryShelter.compassLabel}, {primaryShelter.walkMinutes} menit
            </Text>
          </View>
        </View>

        <View style={styles.placeBlock}>
          <Text style={styles.place}>{primaryShelter.name}</Text>
          <Text style={styles.placeSub}>
            Pengungsian terdekat, sisa 170 tempat
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Bantuan lain</Text>
        <View style={styles.divider} />

        {others.map((pt) => (
          <View key={pt.id}>
            <View style={styles.otherRow}>
              <Panah angleDeg={pt.bearingDeg} size={28} tone="amber" />
              <View style={styles.otherInfo}>
                <Text style={styles.otherName} numberOfLines={1}>
                  {pt.name}
                </Text>
                <Text style={styles.otherMeta} numberOfLines={1}>
                  {pt.compassLabel}, {pt.statusLabel}
                </Text>
              </View>
              <Text style={styles.otherDist}>{pt.distanceLabel}</Text>
            </View>
            <View style={styles.divider} />
          </View>
        ))}

        <View style={styles.meshRow}>
          <BluetoothIcon size={16} weight="fill" color={Colors.dark.amber} />
          <Text style={styles.meshText}>
            Cek HP sekitar tiap 5 menit. Data 4 menit lalu.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.gpsCaption}>{gpsStatus}</Text>
        <Tombol
          label="Perbarui lokasi saya"
          onPress={() => setGpsStatus('Lokasi diperbarui barusan (5 detik)')}
          variant="amber"
          icon={<CrosshairIcon size={20} weight="bold" color={Colors.dark.amber} />}
        />
        <Tombol
          label="Keluar mode hemat"
          onPress={() => router.back()}
          variant="teksAmber"
          icon={<PowerIcon size={18} weight="bold" color={Colors.dark.text} />}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.dark.bg,
  },
  scroll: {
    padding: Layout.formMargin,
    gap: 12,
  },
  batteryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  batteryText: {
    ...Type.smB,
    color: Colors.dark.amber,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginTop: 6,
  },
  heroCol: {
    flex: 1,
  },
  mega: {
    ...Type.mega,
    fontSize: 78,
    lineHeight: 74,
    color: Colors.dark.amber,
  },
  compass: {
    ...Type.h2,
    color: Colors.dark.text,
  },
  placeBlock: {
    gap: 2,
  },
  place: {
    ...Type.h1,
    color: Colors.dark.text,
  },
  placeSub: {
    ...Type.body,
    color: Colors.dark.text2,
  },
  sectionTitle: {
    ...Type.smB,
    color: Colors.dark.text2,
    marginTop: 6,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.dark.line,
  },
  otherRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
  },
  otherInfo: {
    flex: 1,
    gap: 1,
  },
  otherName: {
    ...Type.title,
    color: Colors.dark.text,
  },
  otherMeta: {
    ...Type.sm,
    color: Colors.dark.text2,
  },
  otherDist: {
    ...Type.num,
    color: Colors.dark.amber,
  },
  meshRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 6,
  },
  meshText: {
    ...Type.sm,
    color: Colors.dark.text2,
  },
  footer: {
    paddingHorizontal: Layout.formMargin,
    paddingBottom: 16,
    gap: 8,
  },
  gpsCaption: {
    ...Type.sm,
    color: Colors.dark.text2,
    textAlign: 'center',
  },
});
