import type { ComponentProps } from 'react';
import { Tabs, useRouter, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TentIcon } from 'phosphor-react-native/src/icons/Tent';
import { MapPinPlusIcon } from 'phosphor-react-native/src/icons/MapPinPlus';
import { QrCodeIcon } from 'phosphor-react-native/src/icons/QrCode';
import { ClockCounterClockwiseIcon } from 'phosphor-react-native/src/icons/ClockCounterClockwise';
import { Colors, Layout, Type } from '@/constants/theme';

type TabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

function renderOfficerIcon(name: string, color: string) {
  switch (name) {
    case 'index':
      return <TentIcon size={22} weight="fill" color={color} />;
    case 'tambah':
      return <MapPinPlusIcon size={22} weight="fill" color={color} />;
    case 'qr':
      return <QrCodeIcon size={22} weight="fill" color={color} />;
    case 'riwayat':
      return <ClockCounterClockwiseIcon size={22} weight="fill" color={color} />;
    default:
      return null;
  }
}

const OFFICER_ROUTES: Record<string, Href> = {
  index: '/petugas',
  tambah: '/petugas/tambah',
  qr: '/petugas/qr',
  riwayat: '/petugas/riwayat',
};

function NavPetugas({ state, descriptors }: TabBarProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View
      style={[
        styles.bar,
        {
          height: Layout.tabBarHeight + insets.bottom,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.title ?? route.name;
        const isFocused = state.index === index;
        const tint = isFocused ? Colors.orange : Colors.onBlue;

        const onPress = () => {
          const target = OFFICER_ROUTES[route.name];
          if (!isFocused && target) {
            router.navigate(target);
          }
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            accessibilityRole="tab"
            accessibilityState={{ selected: isFocused }}
            accessibilityLabel={label}
            style={styles.tabItem}
          >
            {isFocused ? <View style={styles.activeIndicator} /> : null}
            {renderOfficerIcon(route.name, tint)}
            <Text style={[styles.tabLabel, { color: tint }]} numberOfLines={1}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function PetugasLayout() {
  return (
    <Tabs
      tabBar={(props) => <NavPetugas {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" options={{ title: 'Posko' }} />
      <Tabs.Screen name="tambah" options={{ title: 'Tambah' }} />
      <Tabs.Screen name="qr" options={{ title: 'QR' }} />
      <Tabs.Screen name="riwayat" options={{ title: 'Riwayat' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: Colors.navy,
    borderTopWidth: 1,
    borderTopColor: Colors.navy2,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    position: 'relative',
  },
  activeIndicator: {
    position: 'absolute',
    top: 0,
    left: 12,
    right: 12,
    height: 4,
    backgroundColor: Colors.orange,
  },
  tabLabel: {
    ...Type.tab,
  },
});
