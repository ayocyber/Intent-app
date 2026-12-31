import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { business } from '@/data/business';
import { me } from '@/data/mock';
import { useApp } from '@/data/store';
import { colors } from '@/theme';
import { startAt } from '@/utils/session';
import { Row } from './biz';
import { Sheet } from './Sheet';
import { Avatar, Button, Card, Screen, SectionTitle, T } from './ui';

const info = {
  identity: { title: 'Identity Verification', body: "Personal accounts don't require verification. Business accounts are verified separately." },
  finance: { title: 'Financial Readiness', body: 'This will let you show that you are ready to buy. It is optional, and nothing is shared without your consent. It is not available yet.' },
  plan: { title: 'Subscription', body: 'You are using Intent for free. Paid plans are for business accounts.' },
};

/** Profile tab for both account types. */
export function AccountHub() {
  const { account, setAccount } = useApp();
  const biz = account === 'business';
  const [open, setOpen] = useState<keyof typeof info | null>(null);
  // Kept while the sheet slides away, so its text does not vanish early.
  const [shown, setShown] = useState<keyof typeof info>('identity');
  const show = (k: keyof typeof info) => { setShown(k); setOpen(k); };
  const details = biz ? '/business/profile' : '/account-info';

  return (
    <Screen tab>
      <T w="extrabold" size={30} color={colors.navy} style={{ marginTop: 14, marginBottom: 14 }}>Profile</T>

      <Pressable accessibilityRole="button" onPress={() => router.push(details)}>
        <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <Avatar size={72} initials={biz ? business.initials : me.initials} />
          <View style={{ flex: 1, gap: 2 }}>
            <T w="bold" size={19} color={colors.navy}>{biz ? business.name : me.name}</T>
            <T size={14} color={colors.textMuted}>{biz ? business.category : me.handle}</T>
            <T size={13} color={colors.textMuted}>{biz ? 'Business account' : 'Personal account'}</T>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.navy} />
        </Card>
      </Pressable>

      <SectionTitle>Account</SectionTitle>
      <Card style={{ paddingVertical: 4 }}>
        <Row icon="person" title="Account Info" sub={biz ? 'Business information' : 'Personal information'} to={details} />
        {biz ? (
          <Row icon="shield-checkmark" title="Business Verification" sub="Confirm your business is genuine" />
        ) : (
          <>
            <Row icon="shield-checkmark" title="Identity Verification" sub="Personal accounts don't require verification" onPress={() => show('identity')} />
            <Row icon="wallet" title="Financial Readiness" sub="Assess your financial capability" onPress={() => show('finance')} />
          </>
        )}
        <Row icon="card" title="Subscription" sub="Manage your subscription" onPress={() => (biz ? router.push('/business/plans') : show('plan'))} last />
      </Card>

      {biz && (
        <>
          <SectionTitle>Business Tools</SectionTitle>
          <Card style={{ paddingVertical: 4 }}>
            <Row icon="cube" title="Products & Supply" sub="What you offer and where" to="/business/supply" />
            <Row icon="stats-chart" title="Business Insights" sub="View analytics" to="/business/insights" />
            <Row icon="people" title="Team Access" sub="Members and permissions" />
            <Row icon="extension-puzzle" title="Integrations" sub="Connect external tools" last />
          </Card>
        </>
      )}

      <SectionTitle>General</SectionTitle>
      <Card style={{ paddingVertical: 4 }}>
        <Row icon="settings" title="Settings" sub="Preferences, support and legal" to="/settings" />
        <Row icon="options" title="Manage Account" sub="Switch account or manage status" to="/manage-account" last />
      </Card>

      <Button
        label="Log Out"
        variant="outline"
        leftIcon="log-out-outline"
        icon={null}
        style={{ marginTop: 24, borderColor: colors.red }}
        onPress={() => { setAccount(null); startAt('/'); }}
      />

      <Sheet visible={open !== null} title={info[shown].title} onClose={() => setOpen(null)}>
        <T size={15} color={colors.textMuted}>{info[shown].body}</T>
        <Button label="Got it" icon={null} size="md" onPress={() => setOpen(null)} />
      </Sheet>
    </Screen>
  );
}
