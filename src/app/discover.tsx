import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppHeader, Button, IconName, MediaTile, Screen, T } from '@/components/ui';
import { useApp } from '@/data/store';
import { colors, radius, shadow } from '@/theme';

const examples: { title: string; quote: string; tag: string; icon: IconName; tagIcon: IconName }[] = [
  { title: 'Find a Property', quote: '"I need a 4-bedroom house in Lekki under ₦300 million."', tag: 'Real Estate', icon: 'home', tagIcon: 'home' },
  { title: 'Find a Product', quote: '"I need a MacBook Pro from a verified dealer, under ₦2 million."', tag: 'Shopping', icon: 'laptop-outline', tagIcon: 'cart' },
  { title: 'Find a Vehicle', quote: '"I want a 2023 Toyota Prado in Lagos, accident-free."', tag: 'Automobile', icon: 'car-sport', tagIcon: 'car' },
  { title: 'Find an Opportunity', quote: '"I\'m looking for an investor for my startup."', tag: 'Business', icon: 'people', tagIcon: 'briefcase' },
  { title: 'Find Someone', quote: '"I need a reliable plumber in Ikeja."', tag: 'Services', icon: 'construct', tagIcon: 'build' },
  { title: 'Find a Job', quote: '"I\'m looking for a marketing job in Lagos."', tag: 'Work & Hire', icon: 'briefcase', tagIcon: 'briefcase' },
];

export default function Discover() {
  const { setDraft } = useApp();

  return (
    <Screen>
      <AppHeader />
      <LinearGradient colors={[colors.yellowTint, colors.yellowSoft]} style={{ borderRadius: radius.xl, padding: 22, marginTop: 8 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <T w="extrabold" size={34} color={colors.ink} style={{ lineHeight: 40 }}>
            Discover with{'\n'}Intent
          </T>
          <View style={{ backgroundColor: colors.yellow, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8, alignSelf: 'flex-start', transform: [{ rotate: '-6deg' }] }}>
            <T w="bold">Just ask!</T>
          </View>
        </View>
        <T w="medium" size={17} style={{ marginTop: 12 }}>
          You don&apos;t have to search.{'\n'}
          <T w="bold" size={17}>Just tell Intent what you need.</T>
        </T>
        <T size={15} color={colors.textMuted} style={{ marginTop: 10 }}>
          Whether it&apos;s a property, a product, a service or an opportunity, Intent finds the right match for you.
        </T>
      </LinearGradient>

      <T w="bold" size={24} color={colors.ink} style={{ marginTop: 26, marginBottom: 14 }}>
        Try asking for…
      </T>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {examples.map((e) => (
          <Pressable
            key={e.title}
            onPress={() => {
              setDraft({ text: e.quote.replace(/"/g, '') });
              router.replace('/home');
            }}
            style={[{ width: '48%', backgroundColor: '#fff', borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: 10, gap: 8 }, shadow.card]}
          >
            <MediaTile icon={e.icon} height={84} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <T w="bold" size={15}>{e.title}</T>
              <Ionicons name="chevron-forward" size={16} color={colors.ink} />
            </View>
            <T size={13} color={colors.textMuted}>{e.quote}</T>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.surfaceAlt, alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12 }}>
              <Ionicons name={e.tagIcon} size={13} color={colors.navy} />
              <T size={12} w="medium">{e.tag}</T>
            </View>
          </Pressable>
        ))}
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.yellowTint, borderRadius: radius.lg, padding: 18, marginTop: 20 }}>
        <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: colors.yellowSoft, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="flash" size={26} color={colors.yellowDeep} />
        </View>
        <View style={{ flex: 1 }}>
          <T w="bold" size={17}>Smart. Simple. Powerful.</T>
          <T size={13} color={colors.textMuted}>Just ask, and Intent connects you with verified businesses, services and opportunities near you.</T>
        </View>
      </View>

      <Button label="Got it! Let's Get Started" style={{ marginTop: 22 }} onPress={() => router.replace('/home')} />
    </Screen>
  );
}
