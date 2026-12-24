import { router } from 'expo-router';

import { Row, TitleHeader } from '@/components/biz';
import { Button, Card, Screen, SectionTitle } from '@/components/ui';
import { business } from '@/data/business';
import { useApp } from '@/data/store';

export default function BusinessSettings() {
  const { setAccount } = useApp();
  return (
    <Screen>
      <TitleHeader title="Settings" sub="Manage your account and preferences." right={false} />
      <Card style={{ paddingVertical: 4 }}>
        <Row icon="business" title={business.name} sub="Business account" to="/business/profile" last />
      </Card>
      <SectionTitle>Account</SectionTitle>
      <Card style={{ paddingVertical: 4 }}>
        <Row icon="create" title="Account Information" sub="Update your business details" to="/business/onboarding" />
        <Row icon="cube" title="Products & Supply" sub="What you offer and where" to="/business/supply" />
        <Row icon="shield-checkmark" title="Security & Password" sub="Keep your account secure" />
        <Row icon="notifications" title="Notifications" sub="Manage alerts and updates" last />
      </Card>
      <SectionTitle>Team & Integrations</SectionTitle>
      <Card style={{ paddingVertical: 4 }}>
        <Row icon="people" title="Team Access" sub="Members and permissions" />
        <Row icon="extension-puzzle" title="Integrations" sub="Connect external tools" last />
      </Card>
      <SectionTitle>Privacy & Billing</SectionTitle>
      <Card style={{ paddingVertical: 4 }}>
        <Row icon="lock-closed" title="Privacy & Permissions" sub="Control your data" />
        <Row icon="card" title="Subscription & Billing" sub="View and manage your plan" to="/business/plans" last />
      </Card>
      <SectionTitle>Account Actions</SectionTitle>
      <Card style={{ paddingVertical: 4 }}>
        <Row icon="pause" title="Deactivate Account" sub="Temporarily disable your account" />
        <Row icon="trash" title="Delete Account" sub="Permanently delete your account" />
        <Row icon="headset" title="Contact Support" sub="Our team is here to help" last />
      </Card>
      <Button label="Log Out" variant="outline" icon={null} leftIcon="log-out-outline" style={{ marginTop: 24 }} onPress={() => { setAccount(null); router.replace('/'); }} />
    </Screen>
  );
}
