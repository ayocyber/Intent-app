import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { View } from 'react-native';

import { AppHeader, Button, Card, IconName, Pill, Screen, SectionTitle, T } from '@/components/ui';
import { useApp } from '@/data/store';
import { colors, radius } from '@/theme';

// Starter business home. Follows the brief: same design language and Intent input
// as personal, plus incoming matched demand. Full business screens still need designs.
const incoming = [
  { id: 'b1', title: '4 Bedroom House in Lekki', meta: '₦250M – ₦300M • Within 60 days', fit: 98, icon: 'home' as IconName, ago: '2m' },
  { id: 'b2', title: '3 Bedroom Apartment, Ikoyi (Rent)', meta: '₦25M / yr • Within 30 days', fit: 91, icon: 'business' as IconName, ago: '18m' },
  { id: 'b3', title: 'Land for Joint Venture, Ibeju-Lekki', meta: '5,000 sqm • Flexible', fit: 84, icon: 'map' as IconName, ago: '1h' },
];

export default function BusinessHome() {
  const { setAccount } = useApp();
  return (
    <Screen>
      <AppHeader back={false} tagline={false} />

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.yellowTint, borderRadius: radius.lg, padding: 14, marginTop: 4 }}>
        <Ionicons name="time-outline" size={22} color={colors.ink} />
        <T size={14} style={{ flex: 1 }}>
          <T w="bold" size={14}>Free trial: 7 days left.</T> Choose a plan to keep receiving matched demand.
        </T>
      </View>

      <T w="extrabold" size={28} color={colors.ink} style={{ marginTop: 20 }}>PrimeHaven Homes</T>
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
        <Pill label="Verification pending" icon="hourglass-outline" tone="yellow" />
        <Pill label="Real Estate • Lagos" tone="grey" />
      </View>

      <View style={{ flexDirection: 'row', gap: 10, marginTop: 18 }}>
        {[
          { n: 12, l: 'New matched\nIntents' },
          { n: 5, l: 'Offers\nsent' },
          { n: '40%', l: 'Response\nrate' },
        ].map((s) => (
          <Card key={s.l} style={{ flex: 1, alignItems: 'center', padding: 12 }}>
            <T w="extrabold" size={24}>{s.n}</T>
            <T size={12} color={colors.textMuted} style={{ textAlign: 'center' }}>{s.l}</T>
          </Card>
        ))}
      </View>

      <SectionTitle>Incoming Matched Intents</SectionTitle>
      <View style={{ gap: 12 }}>
        {incoming.map((i) => (
          <Card key={i.id} style={{ gap: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: colors.yellowSoft, alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name={i.icon} size={24} color={colors.ink} />
              </View>
              <View style={{ flex: 1 }}>
                <T w="bold" size={16}>{i.title}</T>
                <T size={13} color={colors.textMuted}>{i.meta}</T>
              </View>
              <T size={12} color={colors.textFaint}>{i.ago}</T>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Pill label={`${i.fit}% fit`} icon="checkmark-circle" />
              <Button label="Send Offer" size="sm" />
            </View>
          </Card>
        ))}
      </View>

      <Button
        label="Log Out"
        variant="outline"
        icon={null}
        leftIcon="log-out-outline"
        style={{ marginTop: 24 }}
        onPress={() => {
          setAccount(null);
          router.replace('/');
        }}
      />
    </Screen>
  );
}
