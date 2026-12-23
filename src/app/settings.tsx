import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ReactNode, useState } from 'react';
import { Pressable, View } from 'react-native';

import { AppHeader, Avatar, Button, Card, IconName, Pill, Screen, SectionTitle, T } from '@/components/ui';
import { me } from '@/data/mock';
import { useApp } from '@/data/store';
import { colors, radius } from '@/theme';

function Row({ icon, title, sub, right, last }: { icon: IconName; title: string; sub: string; right?: ReactNode; last?: boolean }) {
  return (
    <Pressable style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12, borderBottomWidth: last ? 0 : 1, borderColor: colors.border }}>
      <Ionicons name={icon} size={26} color={colors.navy} />
      <View style={{ flex: 1 }}>
        <T w="bold" size={16}>{title}</T>
        <T size={13} color={colors.textMuted}>{sub}</T>
      </View>
      {right}
      <Ionicons name="chevron-forward" size={20} color={colors.ink} />
    </Pressable>
  );
}

export default function Settings() {
  const { setAccount } = useApp();
  const [theme, setTheme] = useState<'Light' | 'Dark' | 'Auto'>('Light');

  return (
    <Screen>
      <AppHeader />
      <T w="extrabold" size={32} color={colors.ink}>Settings</T>
      <T color={colors.textMuted}>Manage your account, preferences and more.</T>

      <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 16, backgroundColor: colors.surfaceAlt }}>
        <Avatar size={72} initials={me.initials} />
        <View style={{ flex: 1 }}>
          <T w="bold" size={19}>{me.name}</T>
          <T color={colors.textMuted}>{me.handle}</T>
        </View>
        <Button label="Edit Profile" variant="outline" icon={null} size="sm" />
      </Card>

      <SectionTitle>Account & Security</SectionTitle>
      <Card style={{ paddingVertical: 4 }}>
        <Row icon="person-circle" title="Identity Verification" sub="Verify your identity for greater trust." right={<Pill label="Verified" icon="checkmark-circle" />} />
        <Row icon="cash" title="Financial Readiness" sub="Optional. Shared only with your consent." right={<Pill label="Not Verified" tone="grey" />} />
        <Row icon="lock-closed" title="Privacy & Security" sub="Control what respondents can see." />
        <Row icon="notifications" title="Notifications" sub="Manage your notification preferences." last />
      </Card>

      <SectionTitle>Preferences</SectionTitle>
      <Card style={{ paddingVertical: 4 }}>
        <Row icon="location" title="Location Preferences" sub="Default area for your Intents." right={<Pill label={me.location} tone="grey" />} />
        <Row icon="earth" title="Match Reach" sub="Local, national or international." right={<Pill label="Local" tone="grey" />} />
        <Row icon="cash-outline" title="Currency" sub="Choose your preferred currency." right={<Pill label="NGN (₦)" tone="grey" />} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12, borderBottomWidth: 1, borderColor: colors.border }}>
          <Ionicons name="color-palette" size={26} color={colors.navy} />
          <View style={{ flex: 1 }}>
            <T w="bold" size={16}>Appearance</T>
            <T size={13} color={colors.textMuted}>Choose your theme.</T>
          </View>
          <View style={{ flexDirection: 'row', backgroundColor: colors.surfaceAlt, borderRadius: radius.pill, padding: 3 }}>
            {(['Light', 'Dark', 'Auto'] as const).map((t) => (
              <Pressable key={t} onPress={() => setTheme(t)} style={{ paddingHorizontal: 10, paddingVertical: 6, borderRadius: radius.pill, backgroundColor: theme === t ? colors.yellow : 'transparent' }}>
                <T size={13} w="medium">{t}</T>
              </Pressable>
            ))}
          </View>
        </View>
        <Row icon="globe" title="Language & Region" sub="Set your language and region." right={<Pill label="English (NG)" tone="grey" />} last />
      </Card>

      <SectionTitle>Support & More</SectionTitle>
      <Card style={{ paddingVertical: 4 }}>
        <Row icon="headset" title="Help & Support" sub="Get help or contact us." />
        <Row icon="document-text" title="Terms of Service" sub="Read our terms and conditions." />
        <Row icon="shield-checkmark" title="Privacy Policy" sub="Learn how we protect your data." />
        <Row icon="information-circle" title="About Intent" sub="Version 1.0.0" last />
      </Card>

      <Button
        label="Log Out"
        variant="outline"
        leftIcon="log-out-outline"
        icon={null}
        style={{ marginTop: 24 }}
        onPress={() => {
          setAccount(null);
          router.replace('/');
        }}
      />
    </Screen>
  );
}
