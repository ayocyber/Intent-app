import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { AppHeader, Button, Card, IconName, MediaTile, Pill, Screen, T } from './ui';
import { categoryIcon } from '@/data/interpret';
import { intents } from '@/data/mock';
import { useApp } from '@/data/store';
import type { IntentStatus } from '@/data/types';
import { colors } from '@/theme';

type Filter = 'all' | 'active' | 'fulfilled' | 'closed';

const statusPill: Partial<Record<IntentStatus, { label: string; tone: 'yellow' | 'navy' | 'grey'; icon: IconName }>> = {
  active: { label: 'Active', tone: 'yellow', icon: 'checkmark-circle' },
  fulfilled: { label: 'Fulfilled', tone: 'navy', icon: 'checkmark-done-circle' },
  closed: { label: 'Closed', tone: 'grey', icon: 'remove-circle' },
};

export function MyIntents({ tab = false }: { tab?: boolean }) {
  const { home } = useApp();
  const [filter, setFilter] = useState<Filter>('all');
  const count = (s: Filter) => (s === 'all' ? intents.length : intents.filter((i) => i.status === s).length);
  const list = filter === 'all' ? intents : intents.filter((i) => i.status === filter);

  return (
    <Screen tab={tab}>
      <AppHeader back={!tab} />
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginTop: 4 }}>
        <View style={{ flex: 1 }}>
          <T w="extrabold" size={32} color={colors.ink}>My Intents</T>
          <T color={colors.textMuted}>Track and manage all your requests in one place.</T>
        </View>
        <Button label="New Intent" leftIcon="add" icon={null} size="sm" onPress={() => router.dismissTo(home)} />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 16 }}>
        {(['all', 'active', 'fulfilled', 'closed'] as Filter[]).map((f) => {
          const on = f === filter;
          return (
            <Pressable
              key={f}
              onPress={() => setFilter(f)}
              style={{ paddingHorizontal: 16, paddingVertical: 10, borderRadius: 999, backgroundColor: on ? colors.navy : '#fff', borderWidth: 1.5, borderColor: on ? colors.navy : colors.border }}
            >
              <T w="medium" color={on ? '#fff' : colors.text}>
                {f[0].toUpperCase() + f.slice(1)} ({count(f)})
              </T>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={{ gap: 14 }}>
        {list.map((i) => {
          const pill = statusPill[i.status];
          return (
            <Card key={i.id} style={{ padding: 10 }}>
              <Pressable onPress={() => router.push('/matches')} style={{ flexDirection: 'row', gap: 12 }}>
                <MediaTile icon={categoryIcon[i.category] as IconName} width={120} height={110}>
                  {pill && (
                    <View style={{ position: 'absolute', top: 8, left: 8 }}>
                      <Pill label={pill.label} tone={pill.tone} icon={pill.icon} />
                    </View>
                  )}
                </MediaTile>
                <View style={{ flex: 1, gap: 6 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <T w="bold" size={17} style={{ flex: 1 }}>{i.title}</T>
                    <Ionicons name="chevron-forward" size={20} color={colors.ink} />
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                    <Ionicons name="location-outline" size={14} color={colors.textMuted} />
                    <T size={13} color={colors.textMuted}>{i.location}</T>
                    <T size={13} color={colors.textMuted}> | </T>
                    <Ionicons name="calendar-outline" size={14} color={colors.textMuted} />
                    <T size={13} color={colors.textMuted}>{i.timeline}</T>
                  </View>
                  {i.matches > 0 && (
                    <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
                      <Pill label={`${i.matches} Matches`} icon="people" />
                      <Pill label={`${i.responses} Offers`} icon="chatbubble-ellipses-outline" />
                    </View>
                  )}
                </View>
              </Pressable>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10, paddingHorizontal: 4 }}>
                <Ionicons name="time-outline" size={16} color={colors.textMuted} />
                <T size={13} color={colors.textMuted}>
                  {i.status === 'active' ? 'Last activity' : i.status === 'fulfilled' ? 'Completed' : 'Closed'}: {i.lastActivity}
                </T>
              </View>
            </Card>
          );
        })}
      </View>
    </Screen>
  );
}
