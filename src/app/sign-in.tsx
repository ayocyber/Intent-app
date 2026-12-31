import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Button, Checkbox, Field, LinkText, Logo, Screen, Segmented, T } from '@/components/ui';
import { useApp } from '@/data/store';
import type { AccountType } from '@/data/types';
import { colors } from '@/theme';
import { startAt } from '@/utils/session';

export default function SignIn() {
  const { setAccount } = useApp();
  const [type, setType] = useState<AccountType>('personal');
  const [remember, setRemember] = useState(false);
  const biz = type === 'business';

  const submit = () => {
    // TODO: Supabase auth. For now, route into the right experience.
    setAccount(type);
    startAt(biz ? '/business' : '/home');
  };

  return (
    <Screen style={{ paddingTop: 24, gap: 16 }}>
      <Logo size={40} />
      <View style={{ marginTop: 24, marginBottom: 8 }}>
        <T w="extrabold" size={32} color={colors.navy} style={{ lineHeight: 38 }}>
          {biz ? 'Welcome Back,\nBusiness Partner!' : 'Welcome Back!'}
        </T>
        <T size={16} color={colors.textMuted} style={{ marginTop: 8 }}>
          {biz ? 'Sign in to manage your business on Intent.' : 'Sign in to continue your journey on Intent.'}
        </T>
      </View>

      <Segmented
        value={type}
        onChange={setType}
        options={[
          { key: 'personal', label: 'Personal', icon: 'person' },
          { key: 'business', label: 'Business', icon: 'briefcase' },
        ]}
      />

      <Field
        icon="mail-outline"
        placeholder={biz ? 'Business Email or Phone Number' : 'Email or Phone Number'}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <Field icon="lock-closed" placeholder="Password" secure />

      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ flex: 1 }}>
          <Checkbox checked={remember} onToggle={() => setRemember((r) => !r)}>
            <T>Remember me</T>
          </Checkbox>
        </View>
        <LinkText>Forgot Password?</LinkText>
      </View>

      <Button label="Sign In" variant="navy" onPress={submit} />

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 4 }}>
        <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
        <T size={14} color={colors.textMuted}>or continue with</T>
        <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
      </View>

      <Button label="Continue with Google" variant="outline" icon={null} leftIcon="logo-google" size="md" />
      <Button label="Continue with Apple" variant="outline" icon={null} leftIcon="logo-apple" size="md" />

      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 8 }}>
        <T color={colors.textMuted}>{biz ? "Don't have a business account?" : "Don't have an account?"}</T>
        <LinkText onPress={() => router.push({ pathname: '/sign-up', params: { type } })}>
          {biz ? 'Register Business' : 'Sign Up'}
        </LinkText>
      </View>
    </Screen>
  );
}
