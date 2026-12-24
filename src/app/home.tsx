import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { AppHeader, Card, Screen, T } from '@/components/ui';
import { interpret } from '@/data/interpret';
import { intents } from '@/data/mock';
import { useApp } from '@/data/store';
import { colors, fonts, radius, shadow } from '@/theme';

const examples = [
  { emoji: '🏠', text: 'Find me a 4-bedroom house in Lekki.' },
  { emoji: '📱', text: 'I need an iPhone 17 Pro Max.' },
  { emoji: '🤝', text: 'Find a reliable business partner.' },
  { emoji: '🚗', text: 'I need a Toyota Prado.' },
];

export default function Home() {
  const { draft, setDraft } = useApp();
  const active = intents.filter((i) => i.status === 'active').length;
  const responses = intents.filter((i) => i.status === 'active').reduce((s, i) => s + i.responses, 0);

  const submit = (text = draft.text) => {
    const t = text.trim();
    if (!t) return;
    const parsed = interpret(t, draft.city);
    setDraft({ text: t, parsed });
    router.push(parsed.missing.length ? '/clarify' : '/review');
  };

  return (
    <Screen>
      <AppHeader back={false} tagline={false} />

      <View style={{ alignItems: 'center', marginTop: 28 }}>
        <T w="extrabold" size={36} color={colors.ink} style={{ textAlign: 'center', lineHeight: 42 }}>
          What do you need{'\n'}
          <T w="extrabold" size={36} color={colors.yellowDeep}>today?</T>
        </T>
        <T size={17} color={colors.textMuted} style={{ textAlign: 'center', marginTop: 10 }}>
          Tell Intent what you&apos;re looking for.{'\n'}We&apos;ll help make it happen.
        </T>
      </View>

      <View style={[styles.box, shadow.card]}>
        <TextInput
          value={draft.text}
          onChangeText={(text) => setDraft({ text })}
          placeholder="I need…"
          placeholderTextColor={colors.textFaint}
          multiline
          style={styles.input}
          selectionColor={colors.yellowDeep}
        />
        <View style={styles.toolbar}>
          <Pressable style={styles.round} hitSlop={6}>
            <Ionicons name="add" size={24} color={colors.ink} />
          </Pressable>
          <Pressable style={styles.loc}>
            <Ionicons name="location-outline" size={20} color={colors.ink} />
            <T w="medium">{draft.city}</T>
            <Ionicons name="chevron-down" size={16} color={colors.ink} />
          </Pressable>
          <View style={{ flex: 1 }} />
          <Pressable hitSlop={8} style={{ paddingHorizontal: 10 }}>
            <Ionicons name="mic-outline" size={24} color={colors.ink} />
          </Pressable>
          <Pressable onPress={() => submit()} style={[styles.send, shadow.glow]}>
            <Ionicons name="paper-plane" size={22} color={colors.ink} />
          </Pressable>
        </View>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 24, marginBottom: 12 }}>
        <T size={18}>✨</T>
        <T w="bold" size={17}>Try these examples</T>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {examples.map((e) => (
          <Pressable key={e.text} onPress={() => submit(e.text)} style={styles.example}>
            <T size={20}>{e.emoji}</T>
            <T size={14} style={{ flex: 1 }}>{e.text}</T>
            <Ionicons name="chevron-forward" size={16} color={colors.ink} />
          </Pressable>
        ))}
        <Pressable onPress={() => submit('Help me find a job.')} style={[styles.example, { width: '100%' }]}>
          <T size={20}>✈️</T>
          <T size={14} style={{ flex: 1 }}>Help me find a job.</T>
          <Ionicons name="chevron-forward" size={16} color={colors.ink} />
        </Pressable>
      </View>

      <Card style={{ marginTop: 22 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <T w="bold" size={18}>📊 My Activity</T>
          <Pressable onPress={() => router.push('/intents')} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <T w="medium">See all</T>
            <Ionicons name="arrow-forward" size={16} color={colors.ink} />
          </Pressable>
        </View>
        <View style={{ flexDirection: 'row', marginTop: 16 }}>
          {[
            { icon: 'flash' as const, n: active, label: 'Active\nIntents', go: () => router.push('/intents') },
            { icon: 'chatbubbles' as const, n: responses, label: 'New\nResponses', go: () => router.push('/matches') },
            {
              icon: 'time' as const,
              n: 3,
              label: 'Recent\nConversations',
              go: () => router.push({ pathname: '/chat/[id]', params: { id: 'off_1' } }),
            },
          ].map((s, i) => (
            <Pressable
              key={s.label}
              onPress={s.go}
              style={{ flex: 1, alignItems: 'center', gap: 4, borderLeftWidth: i ? 1 : 0, borderColor: colors.border }}
            >
              <Ionicons name={s.icon} size={24} color={colors.yellowDeep} />
              <T w="bold" size={24}>{s.n}</T>
              <T size={14} color={colors.textMuted} style={{ textAlign: 'center' }}>{s.label}</T>
            </Pressable>
          ))}
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  box: {
    marginTop: 28,
    backgroundColor: '#fff',
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  input: {
    minHeight: 64,
    fontFamily: fonts.medium,
    fontSize: 20,
    color: colors.text,
    textAlignVertical: 'top',
  },
  toolbar: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8 },
  round: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loc: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceAlt,
  },
  send: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.yellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  example: {
    width: '48.5%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.lg,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
});
