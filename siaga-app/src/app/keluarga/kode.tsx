import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { CheckCircleIcon } from 'phosphor-react-native/src/icons/CheckCircle';
import { HourglassIcon } from 'phosphor-react-native/src/icons/Hourglass';
import { BluetoothIcon } from 'phosphor-react-native/src/icons/Bluetooth';
import { Colors, Layout, Type } from '@/constants/theme';
import { MOCK_FAMILY_GROUP } from '@/data/mock';
import { Judul } from '@/components/ui/Judul';
import { Papan } from '@/components/ui/Papan';
import { Tombol } from '@/components/ui/Tombol';

/**
 * Layar 14 (Kode grup, menunggu) & 14b (1 bergabung) — mengikuti FigCraft frame 3213.
 */
export default function KodeGrupScreen() {
  const router = useRouter();
  const [joined, setJoined] = useState(false);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Judul title="Bacakan kode ini" />

      <View style={styles.body}>
        <View style={styles.top}>
          <Text style={styles.sub}>
            Ke keluarga di dekatmu, jarak 10 sampai 50 meter.
          </Text>

          <Papan tone="blue">
            <View style={styles.codeBoard}>
              <Text style={styles.codeTitle}>Kode grup</Text>
              <Text style={styles.codeMega} selectable>
                {MOCK_FAMILY_GROUP.joinCode}
              </Text>
              <View style={styles.codeMetaRow}>
                <View style={styles.metaItem}>
                  <HourglassIcon size={15} weight="fill" color={Colors.yellow} />
                  <Text style={styles.metaText}>Berlaku 4 menit 32 detik</Text>
                </View>
                <View style={styles.metaItem}>
                  <BluetoothIcon size={15} weight="fill" color={Colors.white} />
                  <Text style={styles.metaText}>Nearby aktif</Text>
                </View>
              </View>
            </View>
          </Papan>

          <Text style={styles.countTitle}>
            {joined ? '2 orang di grup' : '1 orang di grup'}
          </Text>

          <View style={styles.memberRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>N</Text>
            </View>
            <View style={styles.memberInfo}>
              <Text style={styles.memberName}>Nadia</Text>
              <Text style={styles.memberSub}>Kamu, pembuat grup</Text>
            </View>
          </View>

          {joined ? (
            <View style={styles.memberRow}>
              <View style={[styles.avatar, { backgroundColor: Colors.teal }]}>
                <Text style={styles.avatarText}>M</Text>
              </View>
              <View style={styles.memberInfo}>
                <Text style={styles.memberName}>Mama</Text>
                <Text style={styles.memberSub}>Baru bergabung</Text>
              </View>
              <CheckCircleIcon size={22} weight="fill" color={Colors.teal} />
            </View>
          ) : (
            <View style={styles.waitBanner}>
              <HourglassIcon size={18} weight="fill" color={Colors.yellowText} />
              <Text style={styles.waitText}>
                Menunggu 1 orang lagi memasukkan kode.
              </Text>
            </View>
          )}
        </View>

        <View style={styles.actions}>
          {!joined ? (
            <>
              <Tombol
                label="Simulasikan 1 orang bergabung"
                onPress={() => setJoined(true)}
                variant="biru"
                size="kecil"
              />
              <Tombol label="Butuh 1 orang lagi" variant="kunci" />
            </>
          ) : (
            <Tombol
              label="Buka ruang keluarga"
              onPress={() => router.replace('/(tabs)/keluarga')}
              variant="utama"
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.canvas,
  },
  body: {
    flex: 1,
    padding: Layout.formMargin,
    justifyContent: 'space-between',
  },
  top: {
    gap: 12,
  },
  sub: {
    ...Type.body,
    color: Colors.text2,
  },
  codeBoard: {
    gap: 6,
  },
  codeTitle: {
    ...Type.title,
    color: Colors.white,
  },
  codeMega: {
    ...Type.mega,
    fontSize: 72,
    lineHeight: 74,
    color: Colors.white,
    letterSpacing: 6,
  },
  codeMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 4,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  metaText: {
    ...Type.smB,
    color: Colors.white,
  },
  countTitle: {
    ...Type.h2,
    color: Colors.text,
    marginTop: 4,
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: Layout.controlRadius,
    backgroundColor: Colors.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...Type.h2,
    color: Colors.white,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    ...Type.title,
    color: Colors.text,
  },
  memberSub: {
    ...Type.sm,
    color: Colors.text2,
  },
  waitBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.yellowBg,
    borderRadius: Layout.tileRadius,
    padding: 14,
  },
  waitText: {
    ...Type.body,
    color: Colors.text,
    flex: 1,
  },
  actions: {
    gap: 8,
  },
});
