import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { IconBadge, Tabs, TitleHeader } from '@/components/biz';
import { Card, IconName, Pill, Screen, T } from '@/components/ui';
import { AlertKind, alerts } from '@/data/business';
import { colors } from '@/theme';
import { openAlert } from '@/utils/openAlert';

type Filter = 'All' | AlertKind;

export default function BusinessNotifications() {
  const [filter, setFilter] = useState<Filter>('All');
  const list = alerts.filter((a) => filter === 'All' || a.kind === filter);
  return (
    <Screen>
      <TitleHeader title="Notifications" sub="Updates on your business activity." right={false} />
      <Tabs<Filter> value={filter} onChange={setFilter} options={[{ key: 'All', label: 'All' }, { key: 'Match', label: 'Matches' }, { key: 'Message', label: 'Messages' }, { key: 'Billing', label: 'Billing' }, { key: 'Milestone', label: 'Milestones' }]} />
      <View style={{ gap: 12 }}>
        {list.map((a) => (
          <Pressable key={a.id} onPress={() => openAlert(a.to)}>
            <Card style={{ flexDirection: 'row', gap: 12 }}>
              <IconBadge icon={a.icon as IconName} />
              <View style={{ flex: 1, gap: 4 }}>
                <T w="bold" size={15} color={colors.navy}>{a.title}</T>
                <T size={13} color={colors.textMuted}>{a.body}</T>
                <Pill label={a.kind} tone={a.kind === 'Match' || a.kind === 'Milestone' ? 'yellow' : 'navy'} />
              </View>
              <T size={12} color={colors.textMuted}>{a.ago}</T>
            </Card>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
