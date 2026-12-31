import { Ionicons } from '@expo/vector-icons';
import { Href, router } from 'expo-router';
import { ReactNode } from 'react';
import { Pressable, ScrollView, StyleProp, View, ViewStyle } from 'react-native';

import type { DemandStatus, Property, ResponseStatus } from '@/data/business';
import { useApp } from '@/data/store';
import { colors, formatNaira, radius } from '@/theme';
import { Card, IconName, MediaTile, Pill, T } from './ui';

export function TitleHeader({ title, sub, right = true, back = true }: { title: string; sub?: string; right?: boolean; back?: boolean }) {
  const { home } = useApp();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 14 }}>
      {back && (
        <Pressable accessibilityLabel="Go back" hitSlop={12} onPress={() => (router.canGoBack() ? router.back() : router.replace(home))}>
          <Ionicons name="chevron-back" size={26} color={colors.ink} />
        </Pressable>
      )}
      <View style={{ flex: 1 }}>
        <T w="extrabold" size={23} color={colors.navy}>{title}</T>
        {sub && <T size={13} color={colors.textMuted}>{sub}</T>}
      </View>
      {right && (
        <>
          <Pressable accessibilityLabel="Notifications" hitSlop={8} onPress={() => router.push('/business/notifications')}>
            <Ionicons name="notifications-outline" size={24} color={colors.ink} />
          </Pressable>
          <Pressable accessibilityLabel="Settings" hitSlop={8} onPress={() => router.push('/settings')}>
            <Ionicons name="settings-outline" size={24} color={colors.ink} />
          </Pressable>
        </>
      )}
    </View>
  );
}

export function Tabs<K extends string>({ options, value, onChange }: { options: { key: K; label: string }[]; value: K; onChange: (k: K) => void }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }} contentContainerStyle={{ gap: 8, paddingBottom: 14 }}>
      {options.map((o) => {
        const on = o.key === value;
        return (
          <Pressable
            key={o.key}
            onPress={() => onChange(o.key)}
            style={{ paddingHorizontal: 16, paddingVertical: 10, borderRadius: radius.pill, backgroundColor: on ? colors.yellow : colors.surfaceAlt, borderWidth: 1, borderColor: on ? colors.yellow : colors.border }}
          >
            <T w={on ? 'bold' : 'medium'} size={14} color={on ? colors.ink : colors.text}>{o.label}</T>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

export function IconBadge({ icon, size = 44, strong, danger }: { icon: IconName; size?: number; strong?: boolean; danger?: boolean }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: danger ? '#FDECEC' : strong ? colors.yellow : colors.yellowSoft, alignItems: 'center', justifyContent: 'center' }}>
      <Ionicons name={icon} size={size * 0.5} color={danger ? colors.red : colors.navy} />
    </View>
  );
}

/** Two-column grid so numbers stay readable on small phones. */
export function Stats({ items }: { items: { icon: IconName; n: string | number; label: string; delta?: string }[] }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
      {items.map((s) => (
        <View key={s.label} style={{ flexGrow: 1, flexBasis: '45%', flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.yellowTint, borderWidth: 1, borderColor: '#FFEFA0', borderRadius: radius.lg, padding: 12 }}>
          <IconBadge icon={s.icon} size={40} strong />
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 6 }}>
              <T w="extrabold" size={20} color={colors.navy}>{s.n}</T>
              {s.delta && <T w="semibold" size={12} color={colors.navy}>↑ {s.delta}</T>}
            </View>
            <T size={12} color={colors.textMuted}>{s.label}</T>
          </View>
        </View>
      ))}
    </View>
  );
}

export function SectionHead({ icon, title, action, onAction }: { icon: IconName; title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 24, marginBottom: 12 }}>
      <Ionicons name={icon} size={22} color={colors.yellowDeep} />
      <T w="bold" size={18} color={colors.navy} style={{ flex: 1 }}>{title}</T>
      {action && (
        <Pressable onPress={onAction} hitSlop={8} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <T w="semibold" size={14} color={colors.navy}>{action}</T>
          <Ionicons name="chevron-forward" size={16} color={colors.navy} />
        </Pressable>
      )}
    </View>
  );
}

/** Settings-style row. Without `to`/`onPress` it is shown as not available yet. */
export function Row({ icon, title, sub, value, danger, to, onPress, last }: { icon: IconName; title: string; sub?: string; value?: ReactNode; danger?: boolean; to?: Href; onPress?: () => void; last?: boolean }) {
  const go = onPress ?? (to ? () => router.push(to) : undefined);
  return (
    <Pressable disabled={!go} onPress={go} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12, borderBottomWidth: last ? 0 : 1, borderColor: colors.border }}>
      <IconBadge icon={icon} danger={danger} />
      <View style={{ flex: 1 }}>
        <T w="bold" size={15} color={danger ? colors.red : colors.navy}>{title}</T>
        {sub && <T size={13} color={colors.textMuted}>{sub}</T>}
      </View>
      {value && <View>{value}</View>}
      {go ? <Ionicons name="chevron-forward" size={20} color={colors.navy} /> : <View><Pill label="Soon" tone="grey" /></View>}
    </Pressable>
  );
}

export function Notice({ icon = 'information-circle', children, style }: { icon?: IconName; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.yellowTint, borderWidth: 1, borderColor: '#FFEFA0', borderRadius: radius.md, padding: 14 }, style]}>
      <Ionicons name={icon} size={22} color={colors.navy} />
      <T size={13} style={{ flex: 1 }}>{children}</T>
    </View>
  );
}

export function Timeline({ steps }: { steps: { title: string; sub: string; done: boolean }[] }) {
  return (
    <View>
      {steps.map((s, i) => (
        <View key={s.title} style={{ flexDirection: 'row', gap: 14 }}>
          <View style={{ alignItems: 'center' }}>
            <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: s.done ? colors.yellow : colors.surfaceAlt, borderWidth: s.done ? 0 : 2, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' }}>
              {s.done && <Ionicons name="checkmark" size={16} color={colors.ink} />}
            </View>
            {i < steps.length - 1 && <View style={{ width: 2, flex: 1, minHeight: 18, backgroundColor: s.done ? colors.yellow : colors.border }} />}
          </View>
          <View style={{ flex: 1, paddingBottom: i < steps.length - 1 ? 14 : 0 }}>
            <T w="bold" size={15} color={colors.navy}>{s.title}</T>
            <T size={13} color={colors.textMuted}>{s.sub}</T>
          </View>
        </View>
      ))}
    </View>
  );
}

export function BarRow({ label, value }: { label: string; value: number }) {
  return (
    <View style={{ gap: 6 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <T size={14}>{label}</T>
        <T w="bold" size={14} color={colors.navy}>{value}%</T>
      </View>
      <View style={{ height: 10, borderRadius: 5, backgroundColor: colors.surfaceAlt, overflow: 'hidden' }}>
        <View style={{ width: `${value}%`, height: '100%', borderRadius: 5, backgroundColor: colors.yellow }} />
      </View>
    </View>
  );
}

const demandMeta: Record<DemandStatus, { label: string; tone: 'yellow' | 'navy' | 'grey'; icon: IconName }> = {
  new: { label: 'New', tone: 'yellow', icon: 'sparkles' },
  progress: { label: 'In Progress', tone: 'navy', icon: 'time' },
  viewed: { label: 'Viewed', tone: 'grey', icon: 'eye' },
  fulfilled: { label: 'Fulfilled', tone: 'yellow', icon: 'checkmark-circle' },
};
export function DemandPill({ status }: { status: DemandStatus }) {
  return <Pill {...demandMeta[status]} />;
}

const responseMeta: Record<ResponseStatus, { label: string; tone: 'yellow' | 'navy' | 'grey'; icon: IconName }> = {
  sent: { label: 'Sent', tone: 'grey', icon: 'paper-plane' },
  viewed: { label: 'Viewed', tone: 'grey', icon: 'eye' },
  shortlisted: { label: 'Shortlisted', tone: 'navy', icon: 'star' },
  accepted: { label: 'Accepted', tone: 'yellow', icon: 'checkmark-circle' },
};
export function ResponsePill({ status }: { status: ResponseStatus }) {
  return <Pill {...responseMeta[status]} />;
}

export function Meta({ icon, children }: { icon: IconName; children: ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
      <Ionicons name={icon} size={14} color={colors.textMuted} />
      <T size={13} color={colors.textMuted} style={{ flexShrink: 1 }}>{children}</T>
    </View>
  );
}

export function PropertyCard({ p, children }: { p: Property; children?: ReactNode }) {
  return (
    <Card style={{ padding: 10, gap: 10 }}>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <MediaTile icon="business" width={104} height={112} />
        <View style={{ flex: 1, gap: 4 }}>
          <Pill label={p.deal} tone={p.deal === 'For Sale' ? 'yellow' : 'navy'} />
          <T w="bold" size={15} color={colors.navy}>{p.title}</T>
          <T w="extrabold" size={17} color={colors.navy}>{formatNaira(p.price)}{p.per}</T>
          <T size={12} color={colors.textMuted}>{p.beds} beds • {p.baths} baths • {p.sqm} sqm</T>
        </View>
      </View>
      {children}
    </Card>
  );
}
