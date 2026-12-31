import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { View } from 'react-native';

import { Notice } from '@/components/biz';
import { Button, Card, Field, Logo, MediaTile, Pill, Screen, SectionTitle, T } from '@/components/ui';
import { colors } from '@/theme';

const steps = ['Verify\nAccount', 'Verify\nBusiness', 'Complete\nProfile', 'Start\nEngaging'];

export default function Onboarding() {
  return (
    <Screen footer={<Button label="Save Profile" onPress={() => (router.canGoBack() ? router.back() : router.replace('/business'))} />}>
      <View style={{ paddingVertical: 14 }}><Logo size={28} /></View>

      <View style={{ flexDirection: 'row' }}>
        {steps.map((s, i) => (
          <View key={s} style={{ flex: 1, alignItems: 'center', gap: 6 }}>
            {i > 0 && <View style={{ position: 'absolute', top: 15, left: '-50%', right: '50%', marginHorizontal: 16, height: 2, backgroundColor: i <= 2 ? colors.yellow : colors.border }} />}
            <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: i <= 2 ? colors.yellow : colors.navySoft, alignItems: 'center', justifyContent: 'center' }}>
              {i < 2 ? <Ionicons name="checkmark" size={18} color={colors.ink} /> : <T w="bold" size={14} color={colors.navy}>{i + 1}</T>}
            </View>
            <T w={i === 2 ? 'bold' : 'regular'} size={12} color={i === 2 ? colors.navy : colors.textMuted} style={{ textAlign: 'center' }}>{s}</T>
          </View>
        ))}
      </View>

      <T w="extrabold" size={28} color={colors.navy} style={{ marginTop: 24, lineHeight: 34 }}>Complete Your{'\n'}Business Profile</T>
      <T color={colors.textMuted} style={{ marginTop: 6 }}>Help customers know more about your business.</T>

      <View style={{ flexDirection: 'row', gap: 12, marginTop: 18 }}>
        {([['Business Logo', 'image-outline'], ['Cover Image', 'images-outline']] as const).map(([label, icon]) => (
          <Card key={label} style={{ flex: 1, padding: 12, gap: 10, alignItems: 'center' }}>
            <T w="bold" size={14} color={colors.navy}>{label}</T>
            <MediaTile icon={icon} height={84} width="100%" />
            <Pill label="Upload: soon" tone="grey" />
          </Card>
        ))}
      </View>

      <SectionTitle>About your business</SectionTitle>
      <View style={{ gap: 12 }}>
        <Field icon="document-text" placeholder="Business description" />
        <Field icon="cube" placeholder="Products and services" />
        <Field icon="location" placeholder="Operating locations" />
        <Field icon="globe" placeholder="Website (optional)" autoCapitalize="none" keyboardType="url" />
      </View>

      <SectionTitle>Social media (optional)</SectionTitle>
      <View style={{ gap: 12 }}>
        <Field icon="logo-instagram" placeholder="Instagram" autoCapitalize="none" />
        <Field icon="logo-x" placeholder="X (Twitter)" autoCapitalize="none" />
        <Field icon="logo-facebook" placeholder="Facebook" autoCapitalize="none" />
        <Field icon="logo-linkedin" placeholder="LinkedIn" autoCapitalize="none" />
      </View>

      <SectionTitle>Contact information</SectionTitle>
      <View style={{ gap: 12 }}>
        <Field icon="call" placeholder="Business phone number" keyboardType="phone-pad" />
        <Field icon="mail" placeholder="Business email address" keyboardType="email-address" autoCapitalize="none" />
      </View>
      <Notice icon="shield-checkmark" style={{ marginTop: 16 }}>Customers never see your phone number or email. You chat and call inside Intent.</Notice>
    </Screen>
  );
}
