import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { Orbit } from '@/components/Orbit';
import { AppHeader, Card, Screen, T } from '@/components/ui';
import { useApp } from '@/data/store';
import { colors, formatNairaShort, radius } from '@/theme';

export default function Matching() {
  const { draft, home } = useApp();
  const p = draft.parsed;
  const [stage, setStage] = useState(0);

  const summary = p
    ? [p.title, p.location, p.budgetMax ? `up to ${formatNairaShort(p.budgetMax)}` : null].filter(Boolean).join(', ')
    : '4-bedroom house in Lekki';

  const steps = [
    { title: 'Understanding your request', body: summary },
    { title: 'Discovering relevant respondents', body: `${p?.categoryLabel ?? 'Real estate'} providers near you` },
    { title: 'Evaluating suitability', body: 'Checking verification, reviews and availability…' },
    { title: 'Preparing your matches', body: 'Almost there…' },
  ];

  // Simulated progress. Will be driven by realtime matching events from the backend.
  useEffect(() => {
    if (stage >= steps.length) {
      const t = setTimeout(() => router.replace('/matches'), 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStage((s) => s + 1), 1100);
    return () => clearTimeout(t);
  }, [stage, steps.length]);

  return (
    <Screen>
      <AppHeader back={false} right={false} onClose={() => router.dismissTo(home)} />
      <View style={{ alignItems: 'center' }}>
        <Orbit size={300} spin icons={['home', 'cart-outline', 'people', 'briefcase', 'car']} />
        <T w="extrabold" size={26} color={colors.ink}>
          Finding the Perfect Matches<T w="extrabold" size={26} color={colors.yellowDeep}>…</T>
        </T>
        <T size={16} color={colors.textMuted} style={{ textAlign: 'center', marginTop: 8 }}>
          Our AI is analysing your request and{'\n'}connecting you with the right people.
        </T>
      </View>

      <Card style={{ marginTop: 22 }}>
        {steps.map((s, i) => {
          const done = i < stage;
          const current = i === stage;
          return (
            <View key={s.title} style={{ flexDirection: 'row', gap: 14, paddingVertical: 10 }}>
              <View style={{ alignItems: 'center' }}>
                <View
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 17,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: done ? colors.yellow : '#fff',
                    borderWidth: done ? 0 : 2,
                    borderColor: current ? colors.yellowDeep : colors.border,
                  }}
                >
                  {done ? (
                    <Ionicons name="checkmark" size={20} color={colors.ink} />
                  ) : current ? (
                    <ActivityIndicator size="small" color={colors.yellowDeep} />
                  ) : null}
                </View>
              </View>
              <View style={{ flex: 1 }}>
                <T w="bold" size={16} color={done || current ? colors.ink : colors.textFaint}>{s.title}</T>
                <T size={14} color={colors.textMuted}>{s.body}</T>
              </View>
            </View>
          );
        })}
      </Card>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, justifyContent: 'center', marginTop: 20 }}>
        <Ionicons name="hourglass-outline" size={28} color={colors.yellowDeep} />
        <View>
          <T w="bold" size={16}>This will only take a moment…</T>
          <T color={colors.textMuted}>Usually less than 30 seconds</T>
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: 12, backgroundColor: colors.yellowSoft, borderRadius: radius.lg, padding: 16, marginTop: 20 }}>
        <Ionicons name="bulb-outline" size={26} color={colors.ink} />
        <View style={{ flex: 1 }}>
          <T w="bold">Did you know?</T>
          <T size={14}>Intent also finds trusted professionals, verified businesses and exclusive opportunities.</T>
        </View>
      </View>
    </Screen>
  );
}
