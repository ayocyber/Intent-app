import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { AppHeader, Avatar, Button, Chip, MediaTile, Pill, Screen, T } from '@/components/ui';
import { offers } from '@/data/mock';
import { useApp } from '@/data/store';
import { colors, formatNaira, formatNairaShort, radius, shadow } from '@/theme';

export default function Matches() {
  const { draft, home } = useApp();
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [banner, setBanner] = useState(true);
  const p = draft.parsed;
  const summary = p
    ? [p.title, p.budgetMin && p.budgetMax ? `${formatNairaShort(p.budgetMin)} – ${formatNairaShort(p.budgetMax)}` : null]
        .filter(Boolean)
        .join(', ')
    : '4-bedroom houses in Lekki, ₦250M – ₦300M';

  return (
    <Screen>
      <AppHeader back={false} tagline />

      {banner && (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.yellowTint, borderWidth: 1, borderColor: colors.yellowSoft, borderRadius: radius.lg, padding: 16, marginTop: 8 }}>
          <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: colors.yellow, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="checkmark" size={26} color={colors.ink} />
          </View>
          <View style={{ flex: 1 }}>
            <T w="bold" size={17}>Great! {offers.length} respondents made offers.</T>
            <T size={14} color={colors.textMuted}>{summary}</T>
          </View>
          <Pressable onPress={() => setBanner(false)} hitSlop={10}>
            <Ionicons name="close" size={22} color={colors.ink} />
          </Pressable>
        </View>
      )}

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingVertical: 16 }}>
        <Chip label="Best Match" icon="sparkles" active />
        <Chip label="Location" icon="chevron-down" />
        <Chip label="Price" icon="chevron-down" />
        <Chip label="More Filters" icon="options-outline" />
      </ScrollView>

      <View style={{ gap: 14 }}>
        {offers.map((o, i) => (
          <Pressable
            key={o.id}
            onPress={() => router.push({ pathname: '/offer/[id]', params: { id: o.id } })}
            style={[{ flexDirection: 'row', gap: 12, backgroundColor: '#fff', borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: 8 }, shadow.card]}
          >
            <MediaTile icon="home" width={124} height={190}>
              {i === 0 && (
                <View style={{ position: 'absolute', top: 0, left: 0, backgroundColor: colors.yellow, borderBottomRightRadius: 12, paddingHorizontal: 8, paddingVertical: 4, flexDirection: 'row', gap: 4, alignItems: 'center' }}>
                  <Ionicons name="star-outline" size={12} color={colors.ink} />
                  <T w="semibold" size={12}>Top Match</T>
                </View>
              )}
              <View style={{ position: 'absolute', bottom: 8, left: 8, backgroundColor: 'rgba(11,20,66,0.75)', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 4, flexDirection: 'row', gap: 4, alignItems: 'center' }}>
                <Ionicons name="images-outline" size={14} color="#fff" />
                <T size={13} color="#fff">{o.photos}</T>
              </View>
            </MediaTile>

            <View style={{ flex: 1, gap: 6, paddingVertical: 4 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Avatar initials={o.respondent.initials} size={34} />
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                    <T w="semibold" size={13} numberOfLines={1} style={{ flexShrink: 1 }}>{o.respondent.name}</T>
                    {o.respondent.verified && <Ionicons name="checkmark-circle" size={14} color={colors.verified} />}
                  </View>
                  <T size={11} color={colors.textMuted}>{o.respondent.kind} • {o.respondent.city}</T>
                </View>
                <Pressable hitSlop={8} onPress={() => setSaved((s) => ({ ...s, [o.id]: !s[o.id] }))}>
                  <Ionicons name={saved[o.id] ? 'heart' : 'heart-outline'} size={22} color={saved[o.id] ? colors.red : colors.ink} />
                </Pressable>
              </View>
              <T w="bold" size={15} numberOfLines={2}>{o.title}</T>
              <T w="extrabold" size={19}>{formatNaira(o.price)}</T>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Ionicons name="location-outline" size={13} color={colors.textMuted} />
                <T size={12} color={colors.textMuted}>{o.location}</T>
                <T size={12} color={colors.textMuted}> | {o.availability}</T>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 2 }}>
                <Pill label={`${o.score}% Match`} icon="checkmark-circle" />
                <T w="semibold" size={13} color={colors.link}>Details →</T>
              </View>
            </View>
          </Pressable>
        ))}
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.yellowTint, borderRadius: radius.lg, padding: 16, marginTop: 18 }}>
        <Ionicons name="bulb-outline" size={26} color={colors.yellowDeep} />
        <View style={{ flex: 1 }}>
          <T w="bold">Can&apos;t find what you&apos;re looking for?</T>
          <T size={13} color={colors.textMuted}>Refine your request or try a different location.</T>
        </View>
        <Button label="Edit Intent" variant="outline" icon={null} size="sm" onPress={() => router.push('/review')} />
      </View>
      <Button label="Back to Home" variant="ghost" icon={null} onPress={() => router.dismissTo(home)} style={{ marginTop: 6 }} />
    </Screen>
  );
}
