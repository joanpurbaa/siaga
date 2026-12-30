import type { ComponentProps } from 'react';
import { Tabs, useRouter, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SignpostIcon } from 'phosphor-react-native/src/icons/Signpost';
import { MapTrifoldIcon } from 'phosphor-react-native/src/icons/MapTrifold';
import { SirenIcon } from 'phosphor-react-native/src/icons/Siren';
import { UsersThreeIcon } from 'phosphor-react-native/src/icons/UsersThree';
import { BroadcastIcon } from 'phosphor-react-native/src/icons/Broadcast';
import { Colors, Layout, Type } from '@/constants/theme';

type TabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

function renderTabIcon(name: string, color: string) {
  switch (name) {
    case 'index':
      return <SignpostIcon size={24} weight="fill" color={color} />;
    case 'peta':
      return <MapTrifoldIcon size={24} weight="fill" color={color} />;
    case 'sos':
      return <SirenIcon size={24} weight="fill" color={Colors.white} />;
    case 'keluarga':
      return <UsersThreeIcon size={24} weight="fill" color={color} />;
    case 'data':
      return <BroadcastIcon size={24} weight="fill" color={color} />;
    default:
      return null;
  }
}

const TAB_ROUTES: Record<string, Href> = {
  index: '/(tabs)',
  peta: '/(tabs)/peta',
  sos: '/(tabs)/sos',
  keluarga: '/(tabs)/keluarga',
  data: '/(tabs)/data',
};

function NavWarga({ state, descriptors }: TabBarProps) {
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
        const isSos = route.name === 'sos';

        const onPress = () => {
          const target = TAB_ROUTES[route.name];
          if (!isFocused && target) {
            router.navigate(target);
          }
        };

        if (isSos) {
          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              accessibilityRole="tab"
              accessibilityState={{ selected: isFocused }}
              accessibilityLabel="SOS dan arahan resmi"
              style={styles.sosBlock}
            >
              {renderTabIcon(route.name, Colors.white)}
              <Text style={styles.sosLabel}>{label}</Text>
            </Pressable>
          );
        }

        const tint = isFocused ? Colors.blue : Colors.text2;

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
            {renderTabIcon(route.name, tint)}
            <Text style={[styles.tabLabel, { color: tint }]} numberOfLines={1}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function WargaTabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <NavWarga {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" options={{ title: 'Arah' }} />
      <Tabs.Screen name="peta" options={{ title: 'Peta' }} />
      <Tabs.Screen name="sos" options={{ title: 'SOS' }} />
      <Tabs.Screen name="keluarga" options={{ title: 'Keluarga' }} />
      <Tabs.Screen name="data" options={{ title: 'Data' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.line,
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
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: Colors.orange,
  },
  tabLabel: {
    ...Type.tab,
  },
  sosBlock: {
    flex: 1,
    backgroundColor: Colors.crimson,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  sosLabel: {
    ...Type.tab,
    color: Colors.white,
  },
});
