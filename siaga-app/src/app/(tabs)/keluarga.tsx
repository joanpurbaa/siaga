import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LockIcon } from 'phosphor-react-native/src/icons/Lock';
import { UsersThreeIcon } from 'phosphor-react-native/src/icons/UsersThree';
import { UserPlusIcon } from 'phosphor-react-native/src/icons/UserPlus';
import { DotsThreeVerticalIcon } from 'phosphor-react-native/src/icons/DotsThreeVertical';
import { KeyIcon } from 'phosphor-react-native/src/icons/Key';
import { ShieldCheckIcon } from 'phosphor-react-native/src/icons/ShieldCheck';
import { WarningCircleIcon } from 'phosphor-react-native/src/icons/WarningCircle';
import { PaperPlaneTiltIcon } from 'phosphor-react-native/src/icons/PaperPlaneTilt';
import { PlusIcon } from 'phosphor-react-native/src/icons/Plus';
import { Colors, Layout, Type } from '@/constants/theme';
import { useSiagaData } from '@/features/use-siaga-state';
import { Papan } from '@/components/ui/Papan';
import { Tombol } from '@/components/ui/Tombol';
import { TombolIkon } from '@/components/ui/TombolIkon';
import type { FamilyMemberState } from '@/data/types';

const AVATAR_COLOR: Record<FamilyMemberState, { bg: string; text: string }> = {
  aman: { bg: Colors.teal, text: Colors.white },
  bantuan: { bg: Colors.crimson, text: Colors.white },
  kabar: { bg: Colors.blue, text: Colors.white },
  belum: { bg: Colors.muted, text: Colors.white },
};

const STATE_LABEL: Record<FamilyMemberState, string> = {
  aman: 'Aman',
  bantuan: 'Bantuan',
  kabar: 'Kabar',
  belum: 'Belum',
};

/**
 * Layar 12 (Keluarga, belum ada grup) & 16 (Ruang keluarga) — mengikuti FigCraft.
 */
export default function KeluargaScreen() {
  const router = useRouter();
  const { hasFamilyGroup, setHasFamilyGroup, familyGroup, setFamilyGroup } =
    useSiagaData();
  const [noteInput, setNoteInput] = useState('');

  // Anggota yang butuh bantuan di urutan paling depan pada strip (DS §9).
  const sortedMembers = [...familyGroup.members].sort((a, b) => {
    if (a.state === 'bantuan' && b.state !== 'bantuan') return -1;
    if (b.state === 'bantuan' && a.state !== 'bantuan') return 1;
    return 0;
  });

  const handleQuickStatus = (state: 'aman' | 'bantuan') => {
    setFamilyGroup((prev) => ({
      ...prev,
      members: prev.members.map((m) =>
        m.isSelf
          ? {
              ...m,
              state,
              lastSeen: 'Baru saja',
              note: state === 'aman' ? 'Saya aman' : 'Butuh bantuan segera',
            }
          : m
      ),
    }));
  };

  const handleSendNote = () => {
    const trimmed = noteInput.trim();
    if (!trimmed) return;
    setFamilyGroup((prev) => ({
      ...prev,
      messages: [
        ...prev.messages,
        {
          id: `msg-${Date.now()}`,
          senderName: 'Nadia',
          text: trimmed,
          time: 'Baru saja',
          deliveryLabel: 'Tersimpan di HP ini',
        },
      ],
    }));
    setNoteInput('');
  };

  if (!hasFamilyGroup) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView
          contentContainerStyle={styles.emptyScroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.emptyHead}>
            <Text style={styles.pageTitle}>Keluarga</Text>
            <Pressable onPress={() => setHasFamilyGroup(true)}>
              <Text style={styles.previewLink}>Lihat ruang</Text>
            </Pressable>
          </View>
          <Text style={styles.emptyDesc}>
            Saling berkabar lewat HP di sekitar, tanpa internet dan pulsa.
          </Text>

          <Papan tone="blue">
            <View style={styles.createBoard}>
              <View style={styles.createTop}>
                <UsersThreeIcon size={36} weight="fill" color={Colors.white} />
                <View style={styles.createText}>
                  <Text style={styles.createTitle}>Buat grup baru</Text>
                  <Text style={styles.createSub}>
                    Kamu dapat kode 6 angka untuk dibacakan ke keluarga di dekatmu.
                  </Text>
                </View>
              </View>
              <Tombol
                label="Buat grup keluarga"
                onPress={() => router.push('/keluarga/buat')}
                variant="utama"
                icon={<PlusIcon size={20} weight="bold" color={Colors.navy} />}
              />
            </View>
          </Papan>

          {/* Kartu putih radius 10 tanpa shadow & tanpa border */}
          <View style={styles.joinCard}>
            <View style={styles.createTop}>
              <KeyIcon size={32} weight="fill" color={Colors.blue} />
              <View style={styles.createText}>
                <Text style={styles.joinTitle}>Sudah punya kode?</Text>
                <Text style={styles.joinSub}>
                  Masukkan 6 angka dari anggota yang membuat grup.
                </Text>
              </View>
            </View>
            <Tombol
              label="Gabung dengan kode"
              onPress={() => router.push('/keluarga/gabung')}
              variant="garis"
            />
          </View>

          <View style={styles.rulesList}>
            <Text style={styles.ruleLine}>• Satu HP hanya bisa punya satu grup.</Text>
            <Text style={styles.ruleLine}>• Grup aktif setelah minimal 2 orang bergabung.</Text>
            <Text style={styles.ruleLine}>
              • Tidak ada chat pribadi. Semua pesan dibaca seluruh grup.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header ruang keluarga */}
      <View style={styles.roomHeader}>
        <View style={styles.roomTitleCol}>
          <Text style={styles.roomTitle} numberOfLines={1}>
            {familyGroup.name}
          </Text>
          <View style={styles.encRow}>
            <LockIcon size={13} weight="fill" color={Colors.text2} />
            <Text style={styles.encText}>
              Terenkripsi, {familyGroup.members.length} anggota
            </Text>
          </View>
        </View>
        <View style={styles.headerBtns}>
          <TombolIkon
            onPress={() => router.push('/keluarga/tambah')}
            size={44}
            tone="surface"
            accessibilityLabel="Tambah anggota"
            icon={<UserPlusIcon size={20} weight="fill" color={Colors.navy} />}
          />
          <TombolIkon
            onPress={() => router.push('/keluarga/anggota')}
            size={44}
            tone="surface"
            accessibilityLabel="Daftar anggota"
            icon={
              <DotsThreeVerticalIcon size={20} weight="bold" color={Colors.navy} />
            }
          />
        </View>
      </View>

      {/* Strip anggota horizontal */}
      <View style={styles.stripWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.strip}
        >
          {sortedMembers.map((m) => {
            const c = AVATAR_COLOR[m.state];
            const initial = m.name.slice(0, 1).toUpperCase();
            return (
              <Pressable
                key={m.id}
                onPress={() => router.push('/keluarga/anggota')}
                style={styles.memberChip}
              >
                <View style={[styles.avatar, { backgroundColor: c.bg }]}>
                  <Text style={[styles.avatarText, { color: c.text }]}>
                    {initial}
                  </Text>
                </View>
                <View>
                  <Text style={styles.chipName}>{m.name}</Text>
                  <Text
                    style={[
                      styles.chipState,
                      {
                        color:
                          m.state === 'belum' ? Colors.text2 : c.bg,
                      },
                    ]}
                  >
                    {STATE_LABEL[m.state]}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Garis waktu kabar keluarga (kronologis, tanpa shadow) */}
      <ScrollView
        contentContainerStyle={styles.logScroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.logTopMeta}>
          <Pressable onPress={() => setHasFamilyGroup(false)}>
            <Text style={styles.previewLink}>State belum ada grup</Text>
          </Pressable>
        </View>

        {/* Status penting di atas sesuai urutan */}
        {sortedMembers
          .filter((m) => m.state === 'bantuan')
          .map((m) => (
            <View key={`alert-${m.id}`} style={styles.logRow}>
              <Text style={styles.logTime}>{m.lastSeen}</Text>
              <View style={styles.logRight}>
                <Text style={styles.logSender}>{m.name}</Text>
                <View style={styles.bannerBantuan}>
                  <WarningCircleIcon size={18} weight="fill" color={Colors.white} />
                  <Text style={styles.bannerLabel} numberOfLines={2}>
                    Butuh bantuan{m.note ? `, ${m.note}` : ''}
                  </Text>
                </View>
              </View>
            </View>
          ))}

        {familyGroup.messages.map((msg) => (
          <View key={msg.id} style={styles.logRow}>
            <Text style={styles.logTime}>{msg.time}</Text>
            <View style={styles.logCard}>
              <Text style={styles.logCardSender}>{msg.senderName}</Text>
              <Text style={styles.logCardBody}>{msg.text}</Text>
              <Text style={styles.logDelivery}>{msg.deliveryLabel}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Kontrol bawah tetap */}
      <View style={styles.bottomBar}>
        <View style={styles.quickRow}>
          <Tombol
            label="Saya aman"
            onPress={() => handleQuickStatus('aman')}
            variant="aman"
            size="kecil"
            style={styles.quickBtn}
            icon={<ShieldCheckIcon size={18} weight="fill" color={Colors.white} />}
          />
          <Tombol
            label="Butuh bantuan"
            onPress={() => handleQuickStatus('bantuan')}
            variant="bahaya"
            size="kecil"
            style={styles.quickBtn}
            icon={<WarningCircleIcon size={18} weight="fill" color={Colors.white} />}
          />
        </View>

        <View style={styles.composeRow}>
          <TextInput
            value={noteInput}
            onChangeText={setNoteInput}
            placeholder="Tulis kabar singkat"
            placeholderTextColor={Colors.muted}
            maxLength={200}
            style={styles.composeInput}
          />
          <TombolIkon
            onPress={handleSendNote}
            size={48}
            tone="navy"
            accessibilityLabel="Kirim kabar"
            icon={<PaperPlaneTiltIcon size={20} weight="fill" color={Colors.white} />}
          />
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
  emptyScroll: {
    padding: Layout.screenMargin,
    gap: 12,
    paddingBottom: 24,
  },
  emptyHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pageTitle: {
    ...Type.h1,
    color: Colors.text,
  },
  emptyDesc: {
    ...Type.body,
    color: Colors.text2,
  },
  previewLink: {
    ...Type.smB,
    color: Colors.blue,
  },
  createBoard: {
    gap: 14,
  },
  createTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  createText: {
    flex: 1,
    gap: 4,
  },
  createTitle: {
    ...Type.h1,
    color: Colors.white,
  },
  createSub: {
    ...Type.body,
    color: Colors.onBlue,
  },
  joinCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.boardRadius,
    padding: 16,
    gap: 14,
  },
  joinTitle: {
    ...Type.h1,
    color: Colors.text,
  },
  joinSub: {
    ...Type.body,
    color: Colors.text2,
  },
  rulesList: {
    paddingHorizontal: 4,
    gap: 6,
  },
  ruleLine: {
    ...Type.sm,
    color: Colors.text2,
  },
  roomHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.formMargin,
    paddingVertical: 10,
    gap: 8,
  },
  roomTitleCol: {
    flex: 1,
    gap: 2,
  },
  roomTitle: {
    ...Type.h1,
    fontSize: 28,
    lineHeight: 30,
    color: Colors.text,
  },
  encRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  encText: {
    ...Type.sm,
    color: Colors.text2,
  },
  headerBtns: {
    flexDirection: 'row',
    gap: 6,
  },
  stripWrap: {
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.line,
  },
  strip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 16,
  },
  memberChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: Layout.avatarRadius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...Type.title,
  },
  chipName: {
    ...Type.smB,
    color: Colors.text,
  },
  chipState: {
    ...Type.tab,
  },
  logScroll: {
    padding: Layout.formMargin,
    gap: 12,
    paddingBottom: 16,
  },
  logTopMeta: {
    alignItems: 'flex-end',
  },
  logRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  logTime: {
    ...Type.sm,
    color: Colors.text2,
    width: 44,
    paddingTop: 2,
  },
  logRight: {
    flex: 1,
    gap: 4,
  },
  logSender: {
    ...Type.smB,
    color: Colors.blue,
  },
  bannerBantuan: {
    backgroundColor: Colors.crimson,
    borderRadius: Layout.controlRadius,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bannerLabel: {
    ...Type.bodyB,
    color: Colors.white,
    flex: 1,
  },
  logCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: Layout.controlRadius,
    padding: 12,
    gap: 4,
  },
  logCardSender: {
    ...Type.smB,
    color: Colors.text,
  },
  logCardBody: {
    ...Type.body,
    color: Colors.text,
  },
  logDelivery: {
    ...Type.tab,
    color: Colors.blue,
    marginTop: 2,
  },
  bottomBar: {
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.line,
    padding: 12,
    gap: 8,
  },
  quickRow: {
    flexDirection: 'row',
    gap: 8,
  },
  quickBtn: {
    flex: 1,
  },
  composeRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  composeInput: {
    flex: 1,
    height: Layout.inputHeight,
    backgroundColor: Colors.surface,
    borderRadius: Layout.controlRadius,
    borderWidth: 1.5,
    borderColor: Colors.inputLine,
    paddingHorizontal: 12,
    ...Type.body,
    color: Colors.text,
  },
});
