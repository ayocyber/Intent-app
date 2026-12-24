import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { AppHeader, Avatar, Button, IconName, MediaTile, Pill, Screen, T } from '@/components/ui';
import { offers } from '@/data/mock';
import { colors, formatNaira, radius } from '@/theme';

export default function OfferDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const o = offers.find((x) => x.id === id) ?? offers[0];
  const [saved, setSaved] = useState(false);
  const [selected, setSelected] = useState(false);

  return (
    <Screen
      footer={
        <View style={{ gap: 10 }}>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <Button
              label="Start Chat"
              leftIcon="chatbubble-ellipses-outline"
              icon={null}
              style={{ flex: 1 }}
              onPress={() => router.push({ pathname: '/chat/[id]', params: { id: o.id } })}
            />
            <Button
              label={saved ? 'Saved' : 'Save'}
              variant="outline"
              leftIcon={saved ? 'bookmark' : 'bookmark-outline'}
              icon={null}
              style={{ flex: 1 }}
              onPress={() => setSaved((s) => !s)}
            />
          </View>
          <Button
            label={selected ? 'Respondent Selected' : 'Select This Offer'}
            variant="navy"
            icon={selected ? 'checkmark' : 'arrow-forward'}
            onPress={() => setSelected(true)}
          />
        </View>
      }
    >
      <AppHeader />

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
        {o.respondent.verified ? <Pill label="Verified Business" icon="checkmark-circle" /> : <View />}
        <Pill label={`${o.respondent.rating} (${o.respondent.reviews} reviews)`} icon="star" tone="yellow" />
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 14 }}>
        <Avatar initials={o.respondent.initials} size={56} />
        <View style={{ flex: 1 }}>
          <T w="bold" size={18}>{o.respondent.name}</T>
          <T color={colors.textMuted}>{o.respondent.kind} • {o.respondent.city}</T>
        </View>
        <Button
          label="Message"
          variant="outline"
          leftIcon="chatbubble-outline"
          icon={null}
          size="sm"
          onPress={() => router.push({ pathname: '/chat/[id]', params: { id: o.id } })}
        />
      </View>

      <MediaTile icon="home" height={220} style={{ marginTop: 16, borderRadius: radius.lg }}>
        <View style={{ position: 'absolute', top: 12, right: 12, backgroundColor: 'rgba(11,20,66,0.75)', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 }}>
          <T color="#fff" size={13}>1 / {o.photos}</T>
        </View>
      </MediaTile>

      <T w="bold" size={24} style={{ marginTop: 16, lineHeight: 30 }}>{o.title}</T>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
        <T w="extrabold" size={30}>{formatNaira(o.price)}</T>
        <Pill label={o.availability} icon="checkmark-circle" />
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 }}>
        {o.specs.map((s) => (
          <View key={s.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Ionicons name={s.icon as IconName} size={20} color={colors.navy} />
            <T size={14}>{s.label}</T>
          </View>
        ))}
      </View>

      <T w="bold" size={18} style={{ marginTop: 20 }}>About This Offer</T>
      <T size={15} color={colors.textMuted} style={{ marginTop: 6 }}>{o.description}</T>

      <View style={{ backgroundColor: colors.surfaceAlt, borderRadius: radius.lg, padding: 16, marginTop: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <Ionicons name="star" size={20} color={colors.yellowDeep} />
          <T w="bold" size={16}>Key Highlights</T>
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', rowGap: 8 }}>
          {o.highlights.map((h) => (
            <View key={h} style={{ width: '50%', flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Ionicons name="checkmark" size={18} color={colors.yellowDeep} />
              <T size={14}>{h}</T>
            </View>
          ))}
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: 10, backgroundColor: colors.yellowTint, borderRadius: radius.md, padding: 12, marginTop: 14 }}>
        <Ionicons name="shield-checkmark-outline" size={20} color={colors.link} />
        <T size={13} style={{ flex: 1 }}>
          Your phone number stays private. Share contact details from the chat only when you&apos;re ready.
        </T>
      </View>
    </Screen>
  );
}
