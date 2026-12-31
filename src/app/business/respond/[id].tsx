import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { Meta, Notice, PropertyCard, SectionHead, TitleHeader } from '@/components/biz';
import { Button, Card, Screen, T } from '@/components/ui';
import { demands, properties } from '@/data/business';
import { useApp } from '@/data/store';
import { colors } from '@/theme';

export default function Respond() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { responses, addResponse } = useApp();
  const d = demands.find((x) => x.id === id) ?? demands[0];
  const params = { id: d.id };
  // The sample inventory only suits d1. Real matching (Step 4) decides this on the server.
  const suitable = d.id === 'd1' ? properties : [];

  return (
    <Screen>
      <TitleHeader title="Respond to Intent" />
      <Card style={{ backgroundColor: colors.yellowTint, gap: 6 }}>
        <T w="semibold" size={13} color={colors.textMuted}>Customer Intent</T>
        <T w="bold" size={17} color={colors.navy}>“{d.quote}”</T>
        <Meta icon="location-outline">{d.location}</Meta>
        <Meta icon="cash-outline">{d.budget}</Meta>
      </Card>

      <SectionHead icon="home" title="Your Suitable Properties" />
      {suitable.length === 0 && <Notice>You have no saved property that suits this request yet. You can still message the customer.</Notice>}
      <View style={{ gap: 14 }}>
        {suitable.map((p) => {
          const rid = `${d.id}-${p.id}`;
          const sent = responses.some((r) => r.id === rid);
          return (
            <PropertyCard key={p.id} p={p}>
              <Button
                label={sent ? 'Shared with Customer' : 'Share Property'}
                size="md"
                icon={null}
                leftIcon={sent ? 'checkmark' : 'arrow-redo'}
                disabled={sent}
                onPress={() => addResponse({ id: rid, demandId: d.id, title: p.title, location: p.location, price: p.price, per: p.per, status: 'sent', ago: 'just now' })}
              />
            </PropertyCard>
          );
        })}
      </View>

      <View style={{ gap: 10, marginTop: 20 }}>
        <Button label="Start Conversation" variant="navy" size="md" icon={null} leftIcon="chatbubble-ellipses-outline" onPress={() => router.push({ pathname: '/business/chat/[id]', params })} />
        <Button label="See My Responses" variant="outline" size="md" onPress={() => router.dismissTo({ pathname: '/business/activity', params: { tab: 'responses' } })} />
      </View>
    </Screen>
  );
}
