import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { IconBadge, Notice, PropertyCard, SectionHead, Timeline, TitleHeader } from '@/components/biz';
import { Avatar, Button, Card, IconName, Pill, Screen, T } from '@/components/ui';
import { demands, properties } from '@/data/business';
import { useApp } from '@/data/store';
import { colors, radius } from '@/theme';

export default function ViewingDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { viewings, setViewing } = useApp();
  const d = demands.find((x) => x.id === id) ?? demands[0];
  const v = viewings[d.id];
  const chat = () => router.push({ pathname: '/business/chat/[id]', params: { id: d.id } });

  if (!v) {
    return (
      <Screen>
        <TitleHeader title="Viewing Details" right={false} />
        <Notice>No viewing has been planned with this customer yet.</Notice>
        <Button label="Open Conversation" style={{ marginTop: 16 }} onPress={chat} />
      </Screen>
    );
  }

  const head = {
    proposed: { icon: 'time' as IconName, title: 'Customer Proposed a Viewing', sub: 'Confirm if the date works for you.' },
    confirmed: { icon: 'checkmark' as IconName, title: 'Viewing Confirmed!', sub: 'The viewing is scheduled with the customer.' },
    cancelled: { icon: 'close' as IconName, title: 'Viewing Cancelled', sub: 'You can suggest another date in the chat.' },
  }[v.status];

  return (
    <Screen>
      <TitleHeader title="Viewing Details" right={false} />
      <View style={{ alignItems: 'center', gap: 6, backgroundColor: v.status === 'cancelled' ? colors.surfaceAlt : colors.yellowSoft, borderRadius: radius.lg, padding: 22 }}>
        <IconBadge icon={head.icon} size={64} strong={v.status !== 'cancelled'} />
        <T w="extrabold" size={22} color={colors.navy} style={{ textAlign: 'center' }}>{head.title}</T>
        <T size={14} color={colors.textMuted} style={{ textAlign: 'center' }}>{head.sub}</T>
      </View>

      <Card style={{ flexDirection: 'row', marginTop: 16 }}>
        {([['calendar-outline', v.day, 'Date'], ['time-outline', v.time, 'Time']] as [IconName, string, string][]).map(([icon, val, label]) => (
          <View key={label} style={{ flex: 1, alignItems: 'center', gap: 2 }}>
            <Ionicons name={icon} size={24} color={colors.navy} />
            <T w="bold" size={16} color={colors.navy}>{val}</T>
            <T size={13} color={colors.textMuted}>{label}</T>
          </View>
        ))}
      </Card>

      {d.id === 'd1' && <View style={{ marginTop: 14 }}><PropertyCard p={properties[0]} /></View>}

      <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 14 }}>
        <Avatar initials={d.initials} size={50} />
        <View style={{ flex: 1 }}>
          <T size={13} color={colors.textMuted}>Customer</T>
          <T w="bold" size={16} color={colors.navy}>{d.customer}</T>
        </View>
        <Pill label="Contact hidden" icon="lock-closed" tone="grey" />
      </Card>

      <SectionHead icon="pulse" title="Viewing Timeline" />
      <Card>
        <Timeline steps={[
          { title: 'Intent created', sub: d.title, done: true },
          { title: 'Viewing requested', sub: `${v.day}, ${v.time}`, done: true },
          { title: v.status === 'proposed' ? 'Awaiting your confirmation' : v.status === 'confirmed' ? 'Viewing confirmed' : 'Viewing cancelled', sub: v.status === 'proposed' ? 'Confirm or suggest another date' : 'Updated just now', done: v.status !== 'proposed' },
        ]} />
      </Card>

      <View style={{ gap: 10, marginTop: 20 }}>
        {v.status === 'proposed' && <Button label="Confirm Viewing" icon={null} leftIcon="checkmark" onPress={() => setViewing(d.id, { ...v, status: 'confirmed' })} />}
        <Button label={v.status === 'confirmed' ? 'Chat with Customer' : 'Suggest Another Date'} variant={v.status === 'proposed' ? 'outline' : 'navy'} icon={null} leftIcon="chatbubble-ellipses-outline" size="md" onPress={chat} />
        {v.status !== 'cancelled' && (
          <Button label="Cancel Viewing" variant="ghost" icon={null} size="md" style={{ borderWidth: 1.5, borderColor: colors.red }} onPress={() => setViewing(d.id, { ...v, status: 'cancelled' })} />
        )}
      </View>
    </Screen>
  );
}
