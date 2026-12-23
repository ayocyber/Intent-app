import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppHeader, IconName, Screen, T } from '@/components/ui';
import { notifications } from '@/data/mock';
import { colors, radius } from '@/theme';

export default function Notifications() {
  return (
    <Screen>
      <AppHeader right={false} />
      <T w="extrabold" size={32} color={colors.ink}>Activity</T>
      <T color={colors.textMuted} style={{ marginBottom: 16 }}>Offers, replies and updates on your Intents.</T>

      <View style={{ gap: 10 }}>
        {notifications.map((n, i) => (
          <Pressable
            key={n.id}
            onPress={() => router.push('/matches')}
            style={{
              flexDirection: 'row',
              gap: 14,
              alignItems: 'center',
              padding: 14,
              borderRadius: radius.lg,
              backgroundColor: i < 2 ? colors.yellowTint : '#fff',
              borderWidth: 1,
              borderColor: i < 2 ? colors.yellowSoft : colors.border,
            }}
          >
            <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: i < 2 ? colors.yellow : colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name={n.icon as IconName} size={22} color={colors.ink} />
            </View>
            <View style={{ flex: 1 }}>
              <T w="bold" size={15}>{n.title}</T>
              <T size={13} color={colors.textMuted}>{n.body}</T>
            </View>
            <T size={12} color={colors.textFaint}>{n.time}</T>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
