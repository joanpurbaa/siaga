import { StyleSheet, Text, View } from 'react-native';
import { CheckCircleIcon } from 'phosphor-react-native/src/icons/CheckCircle';
import { WarningCircleIcon } from 'phosphor-react-native/src/icons/WarningCircle';
import { ChatCircleTextIcon } from 'phosphor-react-native/src/icons/ChatCircleText';
import { ClockIcon } from 'phosphor-react-native/src/icons/Clock';
import { Colors, Layout, Type } from '@/constants/theme';
import type { FamilyMember, FamilyMemberState } from '@/data/types';

interface AnggotaProps {
  member: FamilyMember;
}

const STATE_META: Record<
  FamilyMemberState,
  { label: string; bg: string; border: string; color: string }
> = {
  bantuan: {
    label: 'Butuh bantuan',
    bg: Colors.crimsonBg,
    border: Colors.crimson,
    color: Colors.crimson,
  },
  aman: {
    label: 'Aman',
    bg: Colors.tealBg,
    border: Colors.teal,
    color: Colors.teal,
  },
  kabar: {
    label: 'Ada kabar',
    bg: Colors.blueBg,
    border: Colors.blue,
    color: Colors.blue,
  },
  belum: {
    label: 'Belum ada kabar',
    bg: Colors.subtle,
    border: Colors.line,
    color: Colors.text2,
  },
};

function renderStateIcon(state: FamilyMemberState, color: string) {
  switch (state) {
    case 'bantuan':
      return <WarningCircleIcon size={18} weight="fill" color={color} />;
    case 'aman':
      return <CheckCircleIcon size={18} weight="fill" color={color} />;
    case 'kabar':
      return <ChatCircleTextIcon size={18} weight="fill" color={color} />;
    case 'belum':
      return <ClockIcon size={18} weight="fill" color={color} />;
  }
}

export function Anggota({ member }: AnggotaProps) {
  const meta = STATE_META[member.state];

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: member.state === 'bantuan' ? meta.bg : Colors.surface,
          borderColor: member.state === 'bantuan' ? meta.border : Colors.line,
        },
      ]}
    >
      <View style={styles.topRow}>
        <Text style={styles.name}>
          {member.name}
          {member.isSelf ? ' (Kamu)' : ''}
        </Text>
        <View style={[styles.badge, { backgroundColor: meta.bg }]}>
          {renderStateIcon(member.state, meta.color)}
          <Text style={[styles.badgeText, { color: meta.color }]}>
            {meta.label}
          </Text>
        </View>
      </View>

      {member.note ? <Text style={styles.note}>{member.note}</Text> : null}
      <Text style={styles.time}>{member.lastSeen}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Layout.controlRadius,
    borderWidth: 1,
    padding: 12,
    gap: 4,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  name: {
    ...Type.title,
    color: Colors.text,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    ...Type.smB,
  },
  note: {
    ...Type.body,
    color: Colors.text,
  },
  time: {
    ...Type.sm,
    color: Colors.text2,
  },
});
