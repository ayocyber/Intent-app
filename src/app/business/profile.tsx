import { router } from 'expo-router';
import { View } from 'react-native';

import { Row, SectionHead, TitleHeader } from '@/components/biz';
import { Avatar, Button, Card, Pill, Screen, T } from '@/components/ui';
import { business } from '@/data/business';
import { colors, radius } from '@/theme';

export default function BusinessProfile() {
  return (
    <Screen>
      <TitleHeader title="Business Profile" />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.navy, borderRadius: radius.lg, padding: 18 }}>
        <Avatar initials={business.initials} size={68} />
        <View style={{ flex: 1, gap: 6 }}>
          <T w="extrabold" size={20} color="#fff">{business.name}</T>
          <Pill label="Verified Business" icon="checkmark-circle" />
        </View>
      </View>

      <SectionHead icon="briefcase" title="Business Information" action="Edit" onAction={() => router.push('/business/onboarding')} />
      <Card style={{ gap: 14 }}>
        {[['Business name', business.name], ['Category', business.category], ['Operating locations', business.locations], ['Description', business.description]].map(([l, v]) => (
          <View key={l}>
            <T size={13} color={colors.textMuted}>{l}</T>
            <T w="semibold" size={15} color={colors.navy}>{v}</T>
          </View>
        ))}
      </Card>

      <SectionHead icon="ribbon" title="Subscription Status" />
      <Card style={{ backgroundColor: colors.yellowTint, gap: 12 }}>
        <View>
          <T w="bold" size={17} color={colors.navy}>Free Trial Active</T>
          <T size={14} color={colors.textMuted}>7 days remaining</T>
        </View>
        <Button label="Choose a Plan" size="md" onPress={() => router.push('/business/plans')} />
      </Card>

      <SectionHead icon="grid" title="Quick Links" />
      <Card style={{ paddingVertical: 4 }}>
        <Row icon="cube" title="Products & Supply" sub="What you offer and where" to="/business/supply" />
        <Row icon="stats-chart" title="Business Insights" sub="View analytics" to="/business/insights" />
        <Row icon="chatbubble-ellipses" title="Responses" sub="Manage your responses" onPress={() => router.dismissTo({ pathname: '/business/activity', params: { tab: 'responses' } })} />
        <Row icon="people" title="Team Members" sub="Manage team" last />
      </Card>
    </Screen>
  );
}
