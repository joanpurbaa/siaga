import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { QrCodeIcon } from 'phosphor-react-native/src/icons/QrCode';
import { BluetoothIcon } from 'phosphor-react-native/src/icons/Bluetooth';
import { ChatTextIcon } from 'phosphor-react-native/src/icons/ChatText';
import { BatteryMediumIcon } from 'phosphor-react-native/src/icons/BatteryMedium';
import { SealCheckIcon } from 'phosphor-react-native/src/icons/SealCheck';
import { Colors, Layout, Type } from '@/constants/theme';
import { useSiagaData } from '@/features/use-siaga-state';
import { Tombol } from '@/components/ui/Tombol';
import { Status } from '@/components/ui/Status';

/**
 * Layar 09: Data di HP ini — mengikuti FigCraft frame 2827.
 */
export default function DataScreen() {
  const router = useRouter();
  const { pkg } = useSiagaData();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageTitle}>Data di HP ini</Text>

        {/* Kartu Umur data: radius 10, tanpa shadow/border */}
        <View style={styles.ageCard}>
          <Text style={styles.ageLabel}>Diperbarui</Text>
          <Text style={styles.ageBig}>4 menit lalu</Text>

          <View style={styles.statsRow}>
            <View style={styles.statCol}>
              <Text style={styles.statNum}>{pkg.id}</Text>
              <Text style={styles.statSub}>nomor paket</Text>
            </View>
            <View style={styles.statCol}>
              <Text style={styles.statNum}>{pkg.pointCount}</Text>
              <Text style={styles.statSub}>titik resmi</Text>
            </View>
            <View style={styles.statCol}>
              <Text style={styles.statNum}>15 km</Text>
              <Text style={styles.statSub}>peta offline</Text>
            </View>
          </View>
        </View>

        {/* Status tanda tangan BPBD */}
        <View style={styles.sigRow}>
          <SealCheckIcon size={24} weight="fill" color={Colors.blue} />
          <View style={styles.sigText}>
            <Text style={styles.sigTitle}>Tanda tangan BPBD sah</Text>
            <Text style={styles.sigSub}>Paket lain otomatis ditolak</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Cara data baru masuk</Text>

        {/* Grup kanal sinkronisasi: radius 8, tanpa shadow/border */}
        <View style={styles.channelList}>
          <View style={styles.channelRow}>
            <View style={styles.channelIconBox}>
              <QrCodeIcon size={20} weight="fill" color={Colors.blue} />
            </View>
            <View style={styles.channelBody}>
              <Text style={styles.channelName}>QR posko</Text>
              <Text style={styles.channelSub}>Terakhir hari ini 10.46</Text>
            </View>
            <Status status="ada" label="Siap" />
          </View>

          <View style={styles.divider} />

          <View style={styles.channelRow}>
            <View style={styles.channelIconBox}>
              <BluetoothIcon size={20} weight="fill" color={Colors.blue} />
            </View>
            <View style={styles.channelBody}>
              <Text style={styles.channelName}>Mesh Bluetooth</Text>
              <Text style={styles.channelSub}>Estafet antar HP sekitar</Text>
            </View>
            <Status status="tutup" label="Segera hadir" />
          </View>

          <View style={styles.divider} />

          <View style={styles.channelRow}>
            <View style={styles.channelIconBox}>
              <ChatTextIcon size={20} weight="fill" color={Colors.blue} />
            </View>
            <View style={styles.channelBody}>
              <Text style={styles.channelName}>SMS resmi BPBD</Text>
              <Text style={styles.channelSub}>Lewat sinyal 2G</Text>
            </View>
            <Status status="tutup" label="Segera hadir" />
          </View>
        </View>

        {/* Mode hemat baterai: radius 8, tanpa shadow/border */}
        <Pressable
          onPress={() => router.push('/hemat')}
          style={styles.hematCard}
        >
          <BatteryMediumIcon size={24} weight="fill" color={Colors.navy} />
          <View style={styles.hematBody}>
            <Text style={styles.channelName}>Mode hemat baterai</Text>
            <Text style={styles.channelSub}>
              Layar hitam, GPS hanya saat diminta
            </Text>
          </View>
          <Switch
            value={false}
            onValueChange={() => router.push('/hemat')}
            trackColor={{ false: Colors.inputLine, true: Colors.orange }}
            thumbColor={Colors.white}
          />
        </Pressable>

        <Tombol
          label="Scan QR update"
          onPress={() => router.push('/scan')}
          variant="utama"
          icon={<QrCodeIcon size={20} weight="fill" color={Colors.navy} />}
        />

        <Pressable
          onPress={() => router.push('/onboarding')}
          style={styles.prepLink}
        >
          <Text style={styles.prepLinkText}>Lihat persiapan peta offline</Text>
        </Pressable>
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
    padding: Layout.screenMargin,
    gap: 12,
    paddingBottom: 24,
  },
  pageTitle: {
    ...Type.h1,
    color: Colors.text,
  },
  ageCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.boardRadius,
    padding: 16,
    gap: 4,
  },
  ageLabel: {
    ...Type.smB,
    color: Colors.text2,
  },
  ageBig: {
    ...Type.disp,
    color: Colors.blue,
    marginBottom: 8,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.line,
  },
  statCol: {
    flex: 1,
  },
  statNum: {
    ...Type.h2,
    color: Colors.text,
  },
  statSub: {
    ...Type.sm,
    color: Colors.text2,
  },
  sigRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 4,
  },
  sigText: {
    flex: 1,
  },
  sigTitle: {
    ...Type.title,
    color: Colors.text,
  },
  sigSub: {
    ...Type.sm,
    color: Colors.text2,
  },
  sectionTitle: {
    ...Type.h2,
    color: Colors.text,
    marginTop: 4,
  },
  channelList: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.tileRadius,
    overflow: 'hidden',
  },
  channelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  channelIconBox: {
    width: 36,
    height: 36,
    borderRadius: Layout.controlRadius,
    backgroundColor: Colors.blueBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  channelBody: {
    flex: 1,
    gap: 1,
  },
  channelName: {
    ...Type.title,
    color: Colors.text,
  },
  channelSub: {
    ...Type.sm,
    color: Colors.text2,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.line,
    marginLeft: 62,
  },
  hematCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.tileRadius,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  hematBody: {
    flex: 1,
    gap: 1,
  },
  prepLink: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  prepLinkText: {
    ...Type.smB,
    color: Colors.blue,
  },
});
