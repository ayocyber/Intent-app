import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { BarRow, SectionHead, Stats, Tabs, TitleHeader } from '@/components/biz';
import { Button, Card, Screen, T } from '@/components/ui';
import { colors, radius } from '@/theme';

type Range = '7D' | '30D' | '90D';

// Sample figures only. Real numbers come from matches and responses once the backend exists.
const trend: Record<Range, { labels: string[]; intents: number[]; responses: number[] }> = {
  '7D': { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], intents: [6, 9, 8, 12, 10, 11, 14], responses: [4, 6, 5, 8, 7, 7, 10] },
  '30D': { labels: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'], intents: [48, 58, 66, 76], responses: [28, 36, 42, 50] },
  '90D': { labels: ['Oct', 'Nov', 'Dec'], intents: [150, 198, 248], responses: [84, 120, 156] },
};
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);

export default function Insights() {
  const [range, setRange] = useState<Range>('30D');
  const t = trend[range];
  const max = Math.max(...t.intents);
  return (
    <Screen>
      <TitleHeader title="Business Insights" sub="How your business is doing on Intent." />
      <Tabs<Range> value={range} onChange={setRange} options={[{ key: '7D', label: '7 days' }, { key: '30D', label: '30 days' }, { key: '90D', label: '90 days' }]} />
      <Stats items={[{ icon: 'locate', n: sum(t.intents), label: 'Customer Intents' }, { icon: 'paper-plane', n: sum(t.responses), label: 'Responses Sent' }]} />

      <SectionHead icon="stats-chart" title="Performance" />
      <Card>
        <View style={{ flexDirection: 'row', gap: 18, marginBottom: 14 }}>
          {[['Intents', colors.yellow], ['Responses', colors.navy]].map(([l, c]) => (
            <View key={l} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <View style={{ width: 12, height: 12, borderRadius: 3, backgroundColor: c }} />
              <T size={13}>{l}</T>
            </View>
          ))}
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', borderBottomWidth: 1, borderColor: colors.border }}>
          {t.labels.map((l, i) => (
            <View key={l} style={{ flex: 1, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', gap: 2 }}>
              {[[t.intents[i], colors.yellow], [t.responses[i], colors.navy]].map(([n, c]) => (
                <View key={c} style={{ alignItems: 'center' }}>
                  <T size={10} color={colors.textMuted}>{n}</T>
                  <View style={{ width: 16, height: (Number(n) / max) * 130, backgroundColor: String(c), borderTopLeftRadius: 4, borderTopRightRadius: 4 }} />
                </View>
              ))}
            </View>
          ))}
        </View>
        <View style={{ flexDirection: 'row', marginTop: 6 }}>
          {t.labels.map((l) => <T key={l} size={12} color={colors.textMuted} style={{ flex: 1, textAlign: 'center' }}>{l}</T>)}
        </View>
      </Card>

      <SectionHead icon="home" title="Most Requested" />
      <Card style={{ gap: 14 }}>
        <BarRow label="3-Bedroom Apartments" value={42} />
        <BarRow label="2-Bedroom Apartments" value={34} />
        <BarRow label="Commercial Spaces" value={24} />
      </Card>
      <SectionHead icon="location" title="Top Locations" />
      <Card style={{ gap: 14 }}>
        <BarRow label="Lekki" value={38} />
        <BarRow label="Ikoyi" value={28} />
        <BarRow label="Victoria Island" value={20} />
        <BarRow label="Ajah" value={14} />
      </Card>

      <View style={{ backgroundColor: colors.navy, borderRadius: radius.lg, padding: 18, marginTop: 24, gap: 10 }}>
        <T w="bold" size={17} color={colors.yellow}>✨ Intent Intelligence</T>
        <T size={14} color="#fff">3-bedroom apartments in Lekki are your most requested property.</T>
        <Button label="View Customer Intents" size="md" onPress={() => router.dismissTo({ pathname: '/business/activity', params: { tab: 'intents' } })} />
      </View>
    </Screen>
  );
}
