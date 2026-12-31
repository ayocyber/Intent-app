import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppHeader, Button, Card, Divider, IconName, Screen, T } from '@/components/ui';
import { categoryIcon, interpret } from '@/data/interpret';
import { useApp } from '@/data/store';
import type { Visibility } from '@/data/types';
import { colors, formatNairaShort, radius } from '@/theme';

const visibilityOptions: { key: Visibility; icon: IconName; title: string; body: string }[] = [
  { key: 'matched', icon: 'people', title: 'Matched', body: 'Only relevant, verified respondents can see it.' },
  { key: 'private', icon: 'lock-closed', title: 'Private', body: 'Only people you invite can see it.' },
];

export default function Review() {
  const { draft, setDraft, prefs } = useApp();
  const p = draft.parsed ?? interpret(draft.text || 'I want to buy a 4-bedroom house in Lekki', draft.city);

  const budget =
    p.budgetMax === undefined
      ? 'Open'
      : p.budgetMin && p.budgetMin !== p.budgetMax
        ? `${formatNairaShort(p.budgetMin)} – ${formatNairaShort(p.budgetMax)}`
        : `Up to ${formatNairaShort(p.budgetMax)}`;

  const rows: { icon: IconName; label: string; value: string }[] = [
    { icon: 'location-outline', label: 'Location', value: p.location ?? draft.city },
    { icon: 'earth-outline', label: 'Match reach', value: prefs.reach },
    { icon: 'cash-outline', label: 'Budget', value: budget },
    { icon: 'calendar-outline', label: 'Timeline', value: p.timeline ?? 'Flexible' },
    ...p.requirements.map((r) => ({
      icon: (r.mandatory ? 'checkmark-circle-outline' : 'star-outline') as IconName,
      label: r.label,
      value: `${r.value}${r.mandatory ? '' : ' (flexible)'}`,
    })),
  ];

  return (
    <Screen
      footer={
        <View style={{ gap: 12 }}>
          <Button label="Publish Intent" onPress={() => router.replace('/matching')} />
          <Button label="Edit Details" variant="outline" icon={null} onPress={() => router.back()} />
        </View>
      }
    >
      <AppHeader />

      <View style={{ alignItems: 'center', marginTop: 8 }}>
        <View style={{ width: 92, height: 92, borderRadius: 46, backgroundColor: colors.yellowSoft, alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: colors.yellow, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="checkmark" size={36} color={colors.ink} />
          </View>
        </View>
        <T w="extrabold" size={30} color={colors.ink} style={{ marginTop: 14 }}>Review Your Intent</T>
        <T size={16} color={colors.textMuted} style={{ textAlign: 'center', marginTop: 6 }}>
          Please confirm the details below before{'\n'}we publish your Intent.
        </T>
      </View>

      <Card style={{ marginTop: 20, gap: 14 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: colors.yellowSoft, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name={categoryIcon[p.category] as IconName} size={28} color={colors.ink} />
          </View>
          <View style={{ flex: 1 }}>
            <T w="bold" size={19}>{p.title}</T>
            <T color={colors.textMuted}>{p.categoryLabel}</T>
          </View>
        </View>
        <Divider />
        {rows.map((r) => (
          <View key={r.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Ionicons name={r.icon} size={22} color={colors.ink} />
            <T size={16} color={colors.textMuted} style={{ flex: 1 }}>{r.label}</T>
            <T w="bold" size={16}>{r.value}</T>
          </View>
        ))}
        <Divider />

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Ionicons name="eye-outline" size={22} color={colors.ink} />
          <T w="bold" size={17}>Visibility</T>
        </View>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          {visibilityOptions.map((o) => {
            const on = draft.visibility === o.key;
            return (
              <Pressable
                key={o.key}
                onPress={() => setDraft({ visibility: o.key })}
                style={{
                  flex: 1,
                  padding: 14,
                  borderRadius: radius.md,
                  borderWidth: 1.5,
                  borderColor: on ? colors.yellowDeep : colors.border,
                  backgroundColor: on ? colors.yellowTint : '#fff',
                  gap: 6,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <Ionicons name={o.icon} size={18} color={colors.ink} />
                    <T w="bold">{o.title}</T>
                  </View>
                  <Ionicons name={on ? 'checkmark-circle' : 'ellipse-outline'} size={22} color={on ? colors.yellowDeep : colors.textFaint} />
                </View>
                <T size={13} color={colors.textMuted}>{o.body}</T>
              </Pressable>
            );
          })}
        </View>
        {draft.visibility === 'matched' && (
          <View style={{ flexDirection: 'row', gap: 10, backgroundColor: colors.yellowTint, borderRadius: radius.md, padding: 12 }}>
            <Ionicons name="sparkles" size={20} color={colors.yellowDeep} />
            <T size={13} style={{ flex: 1 }}>
              <T w="semibold" size={13} color="#A07800">Recommended. </T>
              Your phone number is never shared. You chat and call inside Intent.
            </T>
          </View>
        )}
      </Card>
    </Screen>
  );
}
