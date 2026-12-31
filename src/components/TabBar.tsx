import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router/js-tabs';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fonts, radius } from '@/theme';
import type { IconName } from './ui';

export interface TabItem { name: string; title: string; icon: IconName; iconOff: IconName }

/** Bottom navigation used by both account types: Home, Intent, Chat, Profile. */
export function BottomTabs({ items }: { items: TabItem[] }) {
  const { bottom } = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: colors.navy,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontFamily: fonts.semibold, fontSize: 12 },
        tabBarStyle: { height: 64 + bottom, paddingTop: 6, paddingBottom: bottom + 6, backgroundColor: colors.surface, borderTopColor: colors.border },
        sceneStyle: { backgroundColor: colors.surface },
      }}
    >
      {items.map((t) => (
        <Tabs.Screen
          key={t.name}
          name={t.name}
          options={{
            title: t.title,
            tabBarIcon: ({ focused }) => (
              <View style={{ width: 52, height: 30, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', backgroundColor: focused ? colors.yellow : 'transparent' }}>
                <Ionicons name={focused ? t.icon : t.iconOff} size={21} color={focused ? colors.navy : colors.textMuted} />
              </View>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
