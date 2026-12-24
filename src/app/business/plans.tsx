import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { View } from 'react-native';

import { IconBadge, Notice, SectionHead, TitleHeader } from '@/components/biz';
import { Button, Card, IconName, Pill, Screen, T } from '@/components/ui';
import { plans } from '@/data/business';
import { colors, formatNaira, radius } from '@/theme';

export default function Plans() {
  const [picked, setPicked] = useState<string | null>(null);
  const plan = plans.find((p) => p.id === picked);
  return (
    <Screen>
      <TitleHeader title="Subscription & Billing" />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, backgroundColor: colors.yellow, borderRadius: radius.lg, padding: 18 }}>
        <View style={{ width: 66, height: 66, borderRadius: 16, backgroundColor: colors.navy, alignItems: 'center', justifyContent: 'center' }}>
          <T w="extrabold" size={26} color={colors.yellow} style={{ lineHeight: 30 }}>7</T>
          <T w="bold" size={11} color="#fff">DAYS</T>
        </View>
        <View style={{ flex: 1 }}>
          <T w="extrabold" size={19} color={colors.navy}>Free Trial Active</T>
          <T size={14} color={colors.navy}>Explore Intent and connect with relevant customers.</T>
        </View>
      </View>

      <SectionHead icon="ribbon" title="Subscription Plans" />
      <View style={{ gap: 14 }}>
        {plans.map((p) => (
          <Card key={p.id} style={{ gap: 12, borderWidth: p.popular ? 2 : 1, borderColor: p.popular ? colors.yellow : colors.border, backgroundColor: p.popular ? colors.yellowTint : '#fff' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <IconBadge icon={p.icon as IconName} strong={p.popular} />
              <View style={{ flex: 1 }}>
                <T w="bold" size={18} color={colors.navy}>{p.name}</T>
                <T size={13} color={colors.textMuted}>{p.blurb}</T>
              </View>
              {p.popular && <Pill label="Most Popular" tone="navy" />}
            </View>
            <T w="extrabold" size={26} color={colors.navy}>{formatNaira(p.price)}<T size={14} color={colors.textMuted}> / month</T></T>
            {p.perks.map((k) => (
              <View key={k} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Ionicons name="checkmark-circle" size={18} color={colors.yellowDeep} />
                <T size={14}>{k}</T>
              </View>
            ))}
            <Button label={`Choose ${p.name}`} size="md" variant={p.popular ? 'primary' : 'outline'} icon={null} onPress={() => setPicked(p.id)} />
            {plan?.id === p.id && <Notice>Payments are not connected yet, so you have not been charged. Your free trial continues.</Notice>}
          </Card>
        ))}
      </View>

      <SectionHead icon="receipt" title="Billing History" />
      <Card><T color={colors.textMuted}>No payments yet. Your receipts will show here.</T></Card>
    </Screen>
  );
}
