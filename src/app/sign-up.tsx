import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Button, Checkbox, Field, LinkText, Logo, Screen, Segmented, T } from '@/components/ui';
import { useApp } from '@/data/store';
import type { AccountType } from '@/data/types';
import { colors } from '@/theme';

export default function SignUp() {
  const params = useLocalSearchParams<{ type?: AccountType }>();
  const { setAccount } = useApp();
  const [type, setType] = useState<AccountType>(params.type === 'business' ? 'business' : 'personal');
  const [agree, setAgree] = useState(false);
  const biz = type === 'business';

  const submit = () => {
    // TODO: create account via Supabase; business accounts start the 7-day trial.
    setAccount(type);
    router.replace(biz ? '/business' : '/discover');
  };

  return (
    <Screen style={{ gap: 14 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingTop: 12 }}>
        <Pressable hitSlop={12} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color={colors.ink} />
        </Pressable>
        <Logo size={32} />
      </View>

      <View style={{ marginTop: 20, marginBottom: 6 }}>
        <T w="extrabold" size={32} color={colors.navy} style={{ lineHeight: 38 }}>
          {biz ? 'Register Your\nBusiness' : 'Create Your\nIntent Account'}
        </T>
        <T size={16} color={colors.textMuted} style={{ marginTop: 8 }}>
          {biz
            ? 'Receive relevant, qualified demand. Your 7-day free trial starts today.'
            : 'Join a smarter, more connected platform.'}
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

      {biz ? (
        <>
          <Field icon="business-outline" placeholder="Business Name" />
          <Field icon="person-outline" placeholder="Your Full Name" />
          <Field icon="mail-outline" placeholder="Business Email" autoCapitalize="none" keyboardType="email-address" />
        </>
      ) : (
        <>
          <Field icon="person-outline" placeholder="Full Name" />
          <Field icon="mail-outline" placeholder="Email Address" autoCapitalize="none" keyboardType="email-address" />
        </>
      )}
      <Field
        icon="call-outline"
        placeholder="Phone Number"
        keyboardType="phone-pad"
        prefix={
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, paddingRight: 10, borderRightWidth: 1, borderColor: colors.border }}>
            <T>🇳🇬 +234</T>
          </View>
        }
      />
      <Field icon="lock-closed" placeholder="Create Password" secure />
      <Field icon="lock-closed" placeholder="Confirm Password" secure />

      <Checkbox checked={agree} onToggle={() => setAgree((a) => !a)}>
        <T size={14}>
          I agree to the <T size={14} color={colors.link}>Terms of Service</T> and{' '}
          <T size={14} color={colors.link}>Privacy Policy</T>
        </T>
      </Checkbox>

      <Button label={biz ? 'Start Free Trial' : 'Create Account'} disabled={!agree} onPress={submit} />

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
        <T size={14} color={colors.textMuted}>Or sign up with</T>
        <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
      </View>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Button label="Google" variant="outline" icon={null} leftIcon="logo-google" size="md" style={{ flex: 1 }} />
        <Button label="Apple" variant="outline" icon={null} leftIcon="logo-apple" size="md" style={{ flex: 1 }} />
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 6 }}>
        <T color={colors.textMuted}>Already have an account?</T>
        <LinkText onPress={() => router.replace('/sign-in')}>Log In</LinkText>
      </View>
    </Screen>
  );
}
