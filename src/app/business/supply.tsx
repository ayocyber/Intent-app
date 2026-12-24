import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, Switch, TextInput, View } from 'react-native';

import { IconBadge, SectionHead, TitleHeader } from '@/components/biz';
import { Button, Card, Chip, IconName, Screen, T } from '@/components/ui';
import { colors, fonts, radius } from '@/theme';

interface Offering { name: string; sub: string; icon: IconName }

const base: Offering[] = [
  { name: 'Residential Rentals', sub: 'Apartments and houses for rent', icon: 'home' },
  { name: 'Commercial Rentals', sub: 'Office, retail and warehouse for rent', icon: 'business' },
  { name: 'Residential Sales', sub: 'Houses and apartments for sale', icon: 'key' },
  { name: 'Commercial Sales', sub: 'Office, retail and industrial for sale', icon: 'storefront' },
];
// react-native-web uses its own prop for the "on" thumb, which is teal by default.
const webThumb = { activeThumbColor: colors.navy } as object;
const cities = ['Lagos', 'Abuja', 'Port Harcourt', 'Ibadan'];
const toggle = (list: string[], x: string) => (list.includes(x) ? list.filter((i) => i !== x) : [...list, x]);

export default function Supply() {
  const [offerings, setOfferings] = useState(base);
  const [picked, setPicked] = useState(['Residential Rentals', 'Residential Sales']);
  const [places, setPlaces] = useState(['Lagos', 'Abuja']);
  const [available, setAvailable] = useState(true);
  const [custom, setCustom] = useState('');

  const add = () => {
    const name = custom.trim();
    if (!name) return;
    if (!offerings.some((o) => o.name.toLowerCase() === name.toLowerCase())) {
      setOfferings((o) => [...o, { name, sub: 'Custom', icon: 'cube' }]);
      setPicked((p) => [...p, name]);
    }
    setCustom('');
  };

  return (
    <Screen>
      <TitleHeader title="Products & Supply" sub="Tell us what you offer. We use this to match you." />

      <SectionHead icon="cube" title="Products & Services" />
      <View style={{ gap: 10 }}>
        {offerings.map((o) => {
          const on = picked.includes(o.name);
          return (
            <Pressable key={o.name} accessibilityRole="checkbox" accessibilityState={{ checked: on }} onPress={() => setPicked((p) => toggle(p, o.name))} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: radius.lg, borderWidth: 1.5, borderColor: on ? colors.yellow : colors.border, backgroundColor: on ? colors.yellowTint : '#fff' }}>
              <IconBadge icon={o.icon} strong={on} />
              <View style={{ flex: 1 }}>
                <T w="bold" size={15} color={colors.navy}>{o.name}</T>
                <T size={13} color={colors.textMuted}>{o.sub}</T>
              </View>
              <Ionicons name={on ? 'checkmark-circle' : 'ellipse-outline'} size={24} color={on ? colors.navy : colors.textFaint} />
            </Pressable>
          );
        })}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12 }}>
        <TextInput value={custom} onChangeText={setCustom} onSubmitEditing={add} placeholder="Add custom product or service" placeholderTextColor={colors.textFaint} style={{ flex: 1, minWidth: 0, height: 48, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.border, paddingHorizontal: 14, fontFamily: fonts.regular, fontSize: 15, color: colors.text }} />
        <Button label="Add" icon={null} leftIcon="add" size="md" onPress={add} />
      </View>

      <SectionHead icon="location" title="Where You Supply" />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {cities.map((c) => <Chip key={c} label={c} active={places.includes(c)} onPress={() => setPlaces((p) => toggle(p, c))} />)}
      </View>

      <SectionHead icon="time" title="Availability" />
      <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ flex: 1 }}>
          <T w="bold" size={15} color={colors.navy}>{available ? 'Currently available' : 'Not available'}</T>
          <T size={13} color={colors.textMuted}>{available ? 'You will receive new matches.' : 'New matches are paused.'}</T>
        </View>
        <Switch value={available} onValueChange={setAvailable} trackColor={{ true: colors.yellow, false: colors.border }} thumbColor={colors.navy} {...webThumb} />
      </Card>
    </Screen>
  );
}
