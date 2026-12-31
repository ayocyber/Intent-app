import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';

import { Tabs, TitleHeader } from '@/components/biz';
import { Avatar, Card, Pill, Screen, T } from '@/components/ui';
import { conversations, demands } from '@/data/business';
import { colors, fonts, radius } from '@/theme';

type Filter = 'all' | 'unread' | 'active' | 'closed';
const all = conversations.map((c) => ({ ...c, d: demands.find((d) => d.id === c.demandId)! }));
const match = (c: (typeof all)[number], f: Filter) => f === 'all' || (f === 'unread' ? c.unread > 0 : c.state === f);

export default function Chats() {
  const [filter, setFilter] = useState<Filter>('all');
  const [q, setQ] = useState('');
  const list = all.filter((c) => match(c, filter) && `${c.d.customer} ${c.d.title} ${c.last}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <Screen tab>
      <TitleHeader back={false} title="Conversations" sub="Chat with your matched customers." />
      <Tabs value={filter} onChange={setFilter} options={(['all', 'unread', 'active', 'closed'] as Filter[]).map((f) => ({ key: f, label: `${f[0].toUpperCase()}${f.slice(1)} (${all.filter((c) => match(c, f)).length})` }))} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, height: 50, borderRadius: radius.pill, backgroundColor: colors.surfaceAlt, paddingHorizontal: 16, marginBottom: 14 }}>
        <Ionicons name="search" size={20} color={colors.textMuted} />
        <TextInput value={q} onChangeText={setQ} placeholder="Search conversations…" placeholderTextColor={colors.textMuted} style={{ flex: 1, minWidth: 0, height: '100%', fontFamily: fonts.regular, fontSize: 15, color: colors.text }} />
      </View>
      <View style={{ gap: 12 }}>
        {list.map((c) => (
          <Pressable key={c.demandId} onPress={() => router.push({ pathname: '/business/chat/[id]', params: { id: c.demandId } })}>
            <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 }}>
              <Avatar initials={c.d.initials} size={52} />
              <View style={{ flex: 1, gap: 2 }}>
                <T w="bold" size={16} color={colors.navy}>{c.d.customer}</T>
                <T size={13} color={colors.textMuted}>{c.d.title}</T>
                <T size={14} w={c.unread ? 'semibold' : 'regular'} numberOfLines={1}>{c.last}</T>
              </View>
              <View style={{ alignItems: 'flex-end', gap: 6 }}>
                <T size={12} color={colors.textMuted}>{c.ago}</T>
                {c.unread > 0 ? (
                  <View style={{ minWidth: 24, height: 24, borderRadius: 12, backgroundColor: colors.yellow, alignItems: 'center', justifyContent: 'center' }}><T w="bold" size={13}>{c.unread}</T></View>
                ) : <Pill label={c.state === 'active' ? 'Active' : 'Closed'} tone={c.state === 'active' ? 'yellow' : 'grey'} />}
              </View>
            </Card>
          </Pressable>
        ))}
        {list.length === 0 && <T color={colors.textMuted} style={{ textAlign: 'center', marginTop: 20 }}>No conversations found.</T>}
      </View>
    </Screen>
  );
}
