import { router } from 'expo-router';
import { View } from 'react-native';

import { Orbit } from '@/components/Orbit';
import { Button, Logo, Screen, T } from '@/components/ui';
import { colors } from '@/theme';

export default function Welcome() {
  return (
    <Screen style={{ alignItems: 'center', paddingTop: 36 }}>
      <Logo size={52} center />
      <View style={{ height: 3, width: 150, backgroundColor: colors.yellow, borderRadius: 3, marginTop: 6 }} />

      <T w="extrabold" size={36} color={colors.ink} style={{ textAlign: 'center', marginTop: 36, lineHeight: 42 }}>
        Tell Intent{'\n'}what you <T w="extrabold" size={36} color={colors.yellowDeep}>need.</T>
      </T>
      <T size={18} color={colors.textMuted} style={{ textAlign: 'center', marginTop: 12 }}>
        We&apos;ll find the right people{'\n'}to make it happen.
      </T>

      <Orbit
        size={320}
        icons={['home-outline', 'car-outline', 'cart-outline', 'briefcase-outline', 'school-outline', 'airplane-outline', 'heart-outline']}
      />

      <View style={{ width: '100%', gap: 14 }}>
        <Button label="Get Started" onPress={() => router.push('/sign-up')} />
        <Button label="Sign In" variant="outline" icon={null} onPress={() => router.push('/sign-in')} />
      </View>
    </Screen>
  );
}
