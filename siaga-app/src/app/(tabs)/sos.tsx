import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { SealCheckIcon } from 'phosphor-react-native/src/icons/SealCheck';
import { ShareNetworkIcon } from 'phosphor-react-native/src/icons/ShareNetwork';
import { CaretRightIcon } from 'phosphor-react-native/src/icons/CaretRight';
import { IdentificationBadgeIcon } from 'phosphor-react-native/src/icons/IdentificationBadge';
import { Colors, Layout, Type } from '@/constants/theme';
import { MOCK_EMERGENCY_CONTACTS } from '@/data/mock';
import { useSiagaData } from '@/features/use-siaga-state';
import { KontakDarurat } from '@/components/ui/KontakDarurat';
import { PitaArahan } from '@/components/ui/PitaArahan';

/**
 * Layar 11: SOS dan arahan resmi — mengikuti FigCraft frame 3000.
 */
export default function SosScreen() {
  const router = useRouter();
  const { announcements, officerActive } = useSiagaData();

  const secondaryContacts = MOCK_EMERGENCY_CONTACTS.filter((c) => !c.primary).slice(0, 2);
  const primaryContact = MOCK_EMERGENCY_CONTACTS.find((c) => c.primary);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageTitle}>Darurat</Text>

        {/* Satu kartu putih berisi semua arahan resmi (radius 10, tanpa shadow/border) */}
        <View style={styles.announcementsCard}>
          {announcements.map((ann) => (
            <PitaArahan
              key={ann.id}
              level={ann.level}
              text={ann.text}
              time={ann.at}
              variant="inline"
            />
          ))}
          <View style={styles.cardFooter}>
            <SealCheckIcon size={18} weight="fill" color={Colors.blue} />
            <Text style={styles.footerText}>
              Semua arahan ditandatangani BPBD
            </Text>
          </View>
        </View>

        {/* Grid 2 kolom kontak darurat (radius 8, tanpa shadow/border) */}
        <View style={styles.contactRow}>
          {secondaryContacts.map((c) => (
            <KontakDarurat
              key={c.number}
              number={c.number}
              name={c.name}
            />
          ))}
        </View>

        {/* Bagikan aplikasi offline (radius 8, tanpa shadow/border) */}
        <View style={styles.shareCard}>
          <ShareNetworkIcon size={24} weight="fill" color={Colors.blue} />
          <View style={styles.shareText}>
            <Text style={styles.shareTitle}>Bagikan Siaga ke HP sekitar</Text>
            <Text style={styles.shareSub}>
              Kirim aplikasi lewat Wi-Fi Direct, tanpa internet — Segera hadir
            </Text>
          </View>
          <CaretRightIcon size={18} weight="bold" color={Colors.text2} />
        </View>

        {/* Pintu ke mode petugas lapangan */}
        <Pressable
          onPress={() => router.push(officerActive ? '/petugas' : '/aktivasi')}
          accessibilityRole="button"
          accessibilityLabel="Saya petugas BPBD"
          style={({ pressed }) => [
            styles.officerLink,
            { opacity: pressed ? 0.75 : 1 },
          ]}
        >
          <IdentificationBadgeIcon size={20} weight="fill" color={Colors.blue} />
          <Text style={styles.officerLinkText}>
            {officerActive ? 'Saya petugas BPBD (Mode aktif)' : 'Saya petugas BPBD'}
          </Text>
        </Pressable>

        {/* Tombol Panggil 112 merah di bawah */}
        {primaryContact ? (
          <KontakDarurat
            number={primaryContact.number}
            name={primaryContact.name}
            note="Gratis, tetap bisa saat pulsa habis"
            primary
          />
        ) : null}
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
  announcementsCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.boardRadius,
    padding: 16,
    gap: 14,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 4,
  },
  footerText: {
    ...Type.sm,
    color: Colors.text2,
  },
  contactRow: {
    flexDirection: 'row',
    gap: 8,
  },
  shareCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.tileRadius,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  shareText: {
    flex: 1,
    gap: 2,
  },
  shareTitle: {
    ...Type.title,
    color: Colors.text,
  },
  shareSub: {
    ...Type.sm,
    color: Colors.text2,
  },
  officerLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    minHeight: Layout.touchMin,
  },
  officerLinkText: {
    ...Type.bodyB,
    color: Colors.blue,
  },
});
