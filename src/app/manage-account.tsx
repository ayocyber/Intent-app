import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { IconBadge, Notice, Row, TitleHeader } from '@/components/biz';
import { Sheet } from '@/components/Sheet';
import { Avatar, Button, Card, Pill, Screen, SectionTitle, T } from '@/components/ui';
import { business } from '@/data/business';
import { me } from '@/data/mock';
import { useApp } from '@/data/store';
import { colors } from '@/theme';
import { startAt } from '@/utils/session';

export default function ManageAccount() {
  const { account, accounts, setAccount, removeAccount } = useApp();
  const biz = account === 'business';
  const other = biz ? 'personal' : 'business';
  const otherName = biz ? 'Personal' : 'Business';
  const exists = accounts.includes(other);
  const [confirm, setConfirm] = useState(false);
  const [action, setAction] = useState<'deactivate' | 'delete'>('deactivate');
  const ask = (a: typeof action) => { setAction(a); setConfirm(true); };

  const switchAccount = () => {
    if (!exists) {
      router.push({ pathname: '/sign-up', params: { type: other } });
      return;
    }
    setAccount(other);
    startAt(biz ? '/home' : '/business');
  };

  // TODO: call the server once accounts are real (BUILD_PLAN Step 1).
  const proceed = () => {
    setConfirm(false);
    if (action === 'delete' && account) removeAccount(account);
    else setAccount(null);
    startAt('/');
  };

  return (
    <Screen>
      <TitleHeader title="Manage Account" sub="Manage your account type and account status." right={false} />

      <SectionTitle style={{ marginTop: 10 }}>Account Switching</SectionTitle>
      <Pressable accessibilityRole="button" onPress={switchAccount}>
        <Card style={{ gap: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Avatar size={56} initials={biz ? business.initials : me.initials} />
            <Ionicons name="swap-horizontal" size={26} color={colors.yellowDeep} />
            <IconBadge icon={biz ? 'person' : 'business'} size={56} />
            <View style={{ flex: 1 }} />
            <Ionicons name="chevron-forward" size={20} color={colors.navy} />
          </View>
          <View>
            <T w="bold" size={18} color={colors.navy}>{exists ? 'Switch to' : 'Create a'} {otherName} Account</T>
            <T size={14} color={colors.textMuted}>
              {biz ? 'Declare your own needs and get matched.' : 'Access your business profile and tools.'}
            </T>
          </View>
          <Pill label={exists ? 'Available' : 'Not created yet'} icon={exists ? 'checkmark-circle' : 'add-circle'} tone={exists ? 'yellow' : 'grey'} />
        </Card>
      </Pressable>

      <SectionTitle>Account Status</SectionTitle>
      <Card style={{ paddingVertical: 4 }}>
        <Row icon="pause" title="Deactivate Account" sub="Temporarily disable your account. You can return later." onPress={() => ask('deactivate')} />
        <Row icon="trash" danger title="Delete Account" sub="Permanently delete your account and its data, subject to applicable retention requirements." onPress={() => ask('delete')} last />
      </Card>

      <Notice style={{ marginTop: 20 }}>You can switch between your personal and business accounts without logging out.</Notice>

      <Sheet visible={confirm} title={action === 'delete' ? 'Delete this account?' : 'Deactivate this account?'} onClose={() => setConfirm(false)}>
        <T color={colors.textMuted}>
          {action === 'delete'
            ? `Your ${account ?? 'personal'} account and its data will be removed. This cannot be undone.`
            : `Your ${account ?? 'personal'} account will be paused and you will be logged out. Sign in again to return.`}
        </T>
        <Button
          label={action === 'delete' ? 'Delete Account' : 'Deactivate Account'}
          variant={action === 'delete' ? 'danger' : 'navy'}
          icon={null}
          size="md"
          onPress={proceed}
        />
        <Button label="Cancel" variant="outline" icon={null} size="md" onPress={() => setConfirm(false)} />
      </Sheet>
    </Screen>
  );
}
