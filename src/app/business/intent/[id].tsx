import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { DemandPill, Meta, Notice, SectionHead, Timeline, TitleHeader } from '@/components/biz';
import { Avatar, Button, Card, IconName, Pill, Screen, T } from '@/components/ui';
import { demands } from '@/data/business';
import { useApp } from '@/data/store';
import { colors } from '@/theme';

export default function IntentDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { responses, viewings } = useApp();
  const d = demands.find((x) => x.id === id) ?? demands[0];
  const params = { id: d.id };
  const responded = responses.some((r) => r.demandId === d.id);
  const closed = d.status === 'fulfilled';

  return (
    <Screen
      footer={closed ? undefined : (
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Button label="Message" variant="outline" icon={null} leftIcon="chatbubble-outline" size="md" style={{ flex: 1 }} onPress={() => router.push({ pathname: '/business/chat/[id]', params })} />
          <Button label="Respond" size="md" style={{ flex: 1 }} onPress={() => router.push({ pathname: '/business/respond/[id]', params })} />
        </View>
      )}
    >
      <TitleHeader title="Intent Details" />
      <Card style={{ backgroundColor: colors.yellowTint, gap: 8 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <DemandPill status={d.status} />
          <T size={13} color={colors.textMuted}>{d.ref}</T>
        </View>
        <T w="extrabold" size={21} color={colors.navy}>{d.title}</T>
        <T size={15}>“{d.quote}”</T>
        <Meta icon="time-outline">Received {d.ago}</Meta>
        <Meta icon="cash-outline">{d.budget}</Meta>
        <Meta icon="calendar-outline">{d.timeline}</Meta>
      </Card>

      <SectionHead icon="options" title="Customer Preferences" />
      <Card style={{ gap: 14 }}>
        {d.prefs.map((p) => (
          <View key={p.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Ionicons name={p.icon as IconName} size={22} color={colors.navy} />
            <View style={{ flex: 1 }}>
              <T size={13} color={colors.textMuted}>{p.label}</T>
              <T w="semibold" size={15} color={colors.navy}>{p.value}</T>
            </View>
            <Pill label={p.must ? 'Must have' : 'Flexible'} tone={p.must ? 'yellow' : 'grey'} />
          </View>
        ))}
      </Card>

      <SectionHead icon="pulse" title="Intent Activity" />
      <Card>
        <Timeline steps={[
          { title: 'Intent received', sub: d.ago, done: true },
          { title: 'Viewed by you', sub: 'You opened this request', done: true },
          { title: responded ? 'Response sent' : 'Awaiting your response', sub: responded ? 'The customer has your offer' : 'Send an offer or start a conversation', done: responded },
          ...(closed ? [{ title: 'Fulfilled', sub: 'This Intent is completed', done: true }] : []),
        ]} />
      </Card>

      <SectionHead icon="person" title="Customer" />
      <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Avatar initials={d.initials} size={52} />
        <View style={{ flex: 1 }}>
          <T w="bold" size={16} color={colors.navy}>{d.customer}</T>
          <T size={13} color={colors.textMuted}>{d.location}</T>
        </View>
        <Pill label={`${d.fit}% fit`} icon="checkmark-circle" />
      </Card>
      <Notice icon="lock-closed" style={{ marginTop: 12 }}>Phone and email stay hidden until the customer chooses to share them.</Notice>
      {viewings[d.id] && !closed && (
        <Button label="View Viewing Request" variant="outline" size="md" leftIcon="calendar-outline" style={{ marginTop: 14 }} onPress={() => router.push({ pathname: '/business/viewing/[id]', params })} />
      )}
    </Screen>
  );
}
