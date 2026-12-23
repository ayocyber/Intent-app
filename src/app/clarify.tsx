import { router } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import { ScrollView, ScrollViewInstance, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Bubble, Composer, KeyboardView } from '@/components/Chat';
import { AppHeader, Button, Chip, T } from '@/components/ui';
import { interpret } from '@/data/interpret';
import { useApp } from '@/data/store';
import { formatNairaShort } from '@/theme';

type Step = 'budget' | 'area' | 'timeline';
type Msg = { id: string; from: 'me' | 'ai'; text: string; time: string };

const now = () => new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

const budgetOptions = [
  { label: '₦100M – ₦150M', min: 100e6, max: 150e6 },
  { label: '₦150M – ₦200M', min: 150e6, max: 200e6 },
  { label: '₦200M – ₦300M', min: 200e6, max: 300e6 },
  { label: '₦300M+', min: 300e6, max: undefined },
];
const areaOptions = ['Ikate', 'Chevron', 'Ajah', 'Any Area'];
const timelineOptions = ['Within 30 days', 'Within 60 days', 'Within 90 days', 'Flexible'];

const question = (s: Step) =>
  s === 'budget'
    ? "What's your preferred budget?"
    : s === 'area'
      ? 'Is there a specific area you prefer?'
      : 'When do you need it by?';

export default function Clarify() {
  const { draft, setDraft } = useApp();
  const parsed = draft.parsed ?? interpret(draft.text, draft.city);
  const queue = useMemo<Step[]>(() => [...parsed.missing, 'timeline'], [parsed.missing]);
  const [stepIdx, setStepIdx] = useState(0);
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: 'u0', from: 'me', text: draft.text, time: now() },
    { id: 'a0', from: 'ai', text: `Great! I can help you with that.\n\n${question(queue[0])}`, time: now() },
  ]);
  const scroll = useRef<ScrollViewInstance>(null);
  const step = queue[stepIdx] as Step | undefined;

  const answer = (text: string, patch: Partial<typeof parsed> = {}) => {
    const next = { ...parsed, ...patch, missing: parsed.missing.filter((m) => m !== step) };
    setDraft({ parsed: next });
    const nextStep = queue[stepIdx + 1];
    const summary =
      nextStep === undefined
        ? `Got it! ${next.title}${next.location ? ` in ${next.location}` : ''}${
            next.budgetMax ? `, up to ${formatNairaShort(next.budgetMax)}` : ''
          }. Let's review your Intent.`
        : `Got it! ${question(nextStep)}`;
    setMsgs((m) => [
      ...m,
      { id: `u${m.length}`, from: 'me', text, time: now() },
      { id: `a${m.length}`, from: 'ai', text: summary, time: now() },
    ]);
    setStepIdx((i) => i + 1);
    setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 50);
  };

  const freeText = (t: string) => {
    if (step === 'budget') {
      const p = interpret(t);
      answer(t, { budgetMin: p.budgetMin, budgetMax: p.budgetMax });
    } else if (step === 'area') {
      answer(t, { location: `${t}, ${draft.city}` });
    } else if (step === 'timeline') {
      answer(t, { timeline: t });
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <KeyboardView>
        <View style={{ paddingHorizontal: 20 }}>
          <AppHeader />
        </View>
        <ScrollView ref={scroll} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 16 }}>
          {msgs.map((m) => (
            <Bubble key={m.id} from={m.from} time={m.time}>
              {m.text}
            </Bubble>
          ))}

          {step === 'budget' && (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginLeft: 50 }}>
              {budgetOptions.map((o) => (
                <Chip key={o.label} label={o.label} onPress={() => answer(o.label, { budgetMin: o.min, budgetMax: o.max ?? o.min })} />
              ))}
              <Chip label="Other (Let me specify)" />
            </View>
          )}
          {step === 'area' && (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginLeft: 50 }}>
              {areaOptions.map((a) => (
                <Chip
                  key={a}
                  label={a}
                  icon="location-outline"
                  onPress={() => answer(a, a === 'Any Area' ? {} : { location: `${a}, Lekki` })}
                />
              ))}
            </View>
          )}
          {step === 'timeline' && (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginLeft: 50 }}>
              {timelineOptions.map((t) => (
                <Chip key={t} label={t} icon="calendar-outline" onPress={() => answer(t, { timeline: t })} />
              ))}
            </View>
          )}
          {!step && (
            <View style={{ marginTop: 12 }}>
              <Button label="Review My Intent" onPress={() => router.replace('/review')} />
            </View>
          )}
        </ScrollView>
        {step && (
          <View style={{ paddingHorizontal: 16 }}>
            <Composer onSend={freeText} />
            <T size={11} color="#9AA0B8" style={{ textAlign: 'center', marginBottom: 4 }}>
              Intent AI only asks what it needs to match you well.
            </T>
          </View>
        )}
      </KeyboardView>
    </SafeAreaView>
  );
}
