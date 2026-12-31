import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, View } from 'react-native';

import { DemandPill, Meta, ResponsePill, SectionHead, Stats, Tabs, TitleHeader } from '@/components/biz';
import { Button, Card, MediaTile, Screen, T } from '@/components/ui';
import { BizResponse, Demand, demands } from '@/data/business';
import { useApp } from '@/data/store';
import { colors, formatNaira } from '@/theme';

type Tab = 'all' | 'intents' | 'responses' | 'fulfilled';
const tabs: { key: Tab; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'intents', label: 'Customer Intents' },
  { key: 'responses', label: 'My Responses' },
  { key: 'fulfilled', label: 'Fulfilled' },
];

function DemandCard({ d }: { d: Demand }) {
  const params = { id: d.id };
  return (
    <Card style={{ padding: 12, gap: 10 }}>
      <Pressable onPress={() => router.push({ pathname: '/business/intent/[id]', params })} style={{ flexDirection: 'row', gap: 12 }}>
        <MediaTile icon={d.icon} width={84} height={96} />
        <View style={{ flex: 1, gap: 4 }}>
          <DemandPill status={d.status} />
          <T w="bold" size={16} color={colors.navy}>{d.title}</T>
          <T size={13} color={colors.textMuted}>{d.quote}</T>
          <Meta icon="location-outline">{d.location} • {d.ago}</Meta>
        </View>
      </Pressable>
      {d.status !== 'fulfilled' && (
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Button label="View Details" size="sm" variant="outline" icon={null} style={{ flex: 1 }} onPress={() => router.push({ pathname: '/business/intent/[id]', params })} />
          <Button label="Respond" size="sm" icon={null} leftIcon="paper-plane" style={{ flex: 1 }} onPress={() => router.push({ pathname: '/business/respond/[id]', params })} />
        </View>
      )}
    </Card>
  );
}

function ResponseCard({ r }: { r: BizResponse }) {
  const d = demands.find((x) => x.id === r.demandId);
  return (
    <Pressable onPress={() => router.push({ pathname: '/business/chat/[id]', params: { id: r.demandId } })}>
      <Card style={{ padding: 12, flexDirection: 'row', gap: 12 }}>
        <MediaTile icon="business" width={84} height={104} />
        <View style={{ flex: 1, gap: 4 }}>
          <ResponsePill status={r.status} />
          <T w="bold" size={15} color={colors.navy}>{r.title}</T>
          <T w="extrabold" size={16} color={colors.navy}>{formatNaira(r.price)}{r.per}</T>
          <Meta icon="location-outline">{r.location}</Meta>
          <T size={12} color={colors.textMuted}>{d?.ref} • Responded {r.ago}</T>
        </View>
      </Card>
    </Pressable>
  );
}

export default function Activity() {
  const params = useLocalSearchParams<{ tab?: Tab }>();
  // The tab lives in the URL because this screen stays mounted in the bottom navigation.
  const tab: Tab = tabs.find((t) => t.key === params.tab)?.key ?? 'all';
  const setTab = (t: Tab) => router.setParams({ tab: t });
  const { responses } = useApp();
  const done = demands.filter((d) => d.status === 'fulfilled');
  const open = demands.filter((d) => d.status !== 'fulfilled');

  return (
    <Screen tab>
      <TitleHeader back={false} title="Intent Activity" />
      <Tabs value={tab} onChange={setTab} options={tabs} />
      {tab === 'all' && (
        <Stats items={[
          { icon: 'locate', n: demands.length, label: 'Customer Intents' },
          { icon: 'chatbubble-ellipses', n: responses.length, label: 'Responses Sent' },
          { icon: 'star', n: responses.filter((r) => r.status === 'shortlisted').length, label: 'Shortlisted' },
          { icon: 'checkmark-circle', n: done.length, label: 'Fulfilled' },
        ]} />
      )}
      {(tab === 'all' || tab === 'intents') && (
        <>
          <SectionHead icon="locate" title="Customer Intents" />
          <View style={{ gap: 12 }}>{open.map((d) => <DemandCard key={d.id} d={d} />)}</View>
        </>
      )}
      {(tab === 'all' || tab === 'responses') && (
        <>
          <SectionHead icon="paper-plane" title="My Responses" />
          <View style={{ gap: 12 }}>{responses.map((r) => <ResponseCard key={r.id} r={r} />)}</View>
        </>
      )}
      {tab === 'fulfilled' && (
        <>
          <Card style={{ backgroundColor: colors.yellowTint }}>
            <T w="bold" size={17} color={colors.navy}>🎉 Great job!</T>
            <T size={14} color={colors.textMuted}>You have fulfilled {done.length} customer {done.length === 1 ? 'Intent' : 'Intents'}.</T>
          </Card>
          <View style={{ gap: 12, marginTop: 14 }}>{done.map((d) => <DemandCard key={d.id} d={d} />)}</View>
          <Button label="View Insights" size="md" variant="outline" style={{ marginTop: 16 }} onPress={() => router.push('/business/insights')} />
        </>
      )}
    </Screen>
  );
}
