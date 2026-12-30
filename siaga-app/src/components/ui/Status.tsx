import { StyleSheet, Text, View } from 'react-native';
import { CheckCircleIcon } from 'phosphor-react-native/src/icons/CheckCircle';
import { WarningCircleIcon } from 'phosphor-react-native/src/icons/WarningCircle';
import { XCircleIcon } from 'phosphor-react-native/src/icons/XCircle';
import { SealCheckIcon } from 'phosphor-react-native/src/icons/SealCheck';
import { ClockIcon } from 'phosphor-react-native/src/icons/Clock';
import { StatusMeta, Type, type StatusKey } from '@/constants/theme';

interface StatusProps {
  status: StatusKey;
  label?: string;
}

function renderStatusIcon(status: StatusKey, color: string) {
  switch (status) {
    case 'ada':
      return <CheckCircleIcon size={16} weight="fill" color={color} />;
    case 'hampir':
      return <WarningCircleIcon size={16} weight="fill" color={color} />;
    case 'penuh':
      return <XCircleIcon size={16} weight="fill" color={color} />;
    case 'sah':
      return <SealCheckIcon size={16} weight="fill" color={color} />;
    case 'tunggu':
    case 'tutup':
      return <ClockIcon size={16} weight="fill" color={color} />;
  }
}

export function Status({ status, label }: StatusProps) {
  const meta = StatusMeta[status];
  const text = label ?? meta.label;

  return (
    <View style={styles.row} accessibilityLabel={text}>
      {renderStatusIcon(status, meta.color)}
      <Text style={[styles.label, { color: meta.color }]} numberOfLines={1}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  label: {
    ...Type.smB,
  },
});
