import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, TextInput, View } from 'react-native';

import { IconBadge, SectionHead, Stats } from '@/components/biz';
import { AppHeader, Avatar, Button, Card, IconName, Screen, T } from '@/components/ui';
import { alerts, business, demands } from '@/data/business';
import { interpret } from '@/data/interpret';
import { useApp } from '@/data/store';
import { colors, fonts, radius, shadow } from '@/theme';
import { openAlert } from '@/utils/openAlert';

export default function BusinessHome() {
  const { draft, setDraft, responses } = useApp();
  const count = (s: string) => demands.filter((d) => d.status === s).length;

  // A business can declare its own needs, exactly like a personal account (brief 7.2).
  const submit = () => {
    const text = draft.text.trim();
    if (!text) return;
    const parsed = interpret(text, draft.city);
    setDraft({ text, parsed });
    router.push(parsed.missing.length ? '/clarify' : '/review');
  };

  return (
    <Screen tab>
      <AppHeader back={false} tagline={false} />

      <Pressable onPress={() => router.push('/business/profile')} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 8 }}>
        <Avatar initials={business.initials} size={60} />
        <View style={{ flex: 1 }}>
          <T size={15} color={colors.textMuted}>Welcome back,</T>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <T w="extrabold" size={20} color={colors.navy} style={{ flexShrink: 1 }}>{business.name}</T>
            <Ionicons name="checkmark-circle" size={18} color={colors.verified} />
          </View>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.navy} />
      </Pressable>

      <View style={[{ marginTop: 18, backgroundColor: '#fff', borderRadius: radius.xl, borderWidth: 1.5, borderColor: colors.yellow, padding: 16 }, shadow.card]}>
        <T w="bold" size={18} color={colors.navy}>What do you need?</T>
        <TextInput
          value={draft.text}
          onChangeText={(text) => setDraft({ text })}
          placeholder="e.g. Find experienced property agents in Lagos…"
          placeholderTextColor={colors.textFaint}
          multiline
          style={{ minHeight: 48, marginTop: 6, fontFamily: fonts.regular, fontSize: 16, color: colors.text, textAlignVertical: 'top' }}
        />
        <Pressable accessibilityLabel="Send" onPress={submit} style={{ alignSelf: 'flex-end', width: 50, height: 50, borderRadius: 25, backgroundColor: colors.yellow, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="paper-plane" size={20} color={colors.ink} />
        </Pressable>
      </View>

      <SectionHead icon="stats-chart" title="Your Business Activity" action="View Details" onAction={() => router.push('/business/activity')} />
      <Stats
        items={[
          { icon: 'locate', n: count('new'), label: 'New Intents' },
          { icon: 'chatbubble-ellipses', n: responses.length, label: 'Responses Sent' },
          { icon: 'time', n: count('progress'), label: 'In Progress' },
          { icon: 'checkmark-circle', n: count('fulfilled'), label: 'Completed' },
        ]}
      />

      <SectionHead icon="flash" title="Recent Activity" action="See All" onAction={() => router.push('/business/notifications')} />
      <Card style={{ paddingVertical: 4 }}>
        {alerts.slice(0, 3).map((a, i) => (
          <Pressable key={a.id} onPress={() => openAlert(a.to)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderTopWidth: i ? 1 : 0, borderColor: colors.border }}>
            <IconBadge icon={a.icon as IconName} />
            <View style={{ flex: 1 }}>
              <T w="bold" size={15} color={colors.navy}>{a.title}</T>
              <T size={13} color={colors.textMuted}>{a.body}</T>
            </View>
            <T size={12} color={colors.textMuted}>{a.ago}</T>
          </Pressable>
        ))}
      </Card>

      <View style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
        <Button label="Conversations" variant="outline" leftIcon="chatbubbles-outline" icon={null} size="md" style={{ flex: 1, paddingHorizontal: 8 }} onPress={() => router.push('/business/chats')} />
        <Button label="My Requests" variant="outline" leftIcon="list-outline" icon={null} size="md" style={{ flex: 1, paddingHorizontal: 8 }} onPress={() => router.push('/business/requests')} />
      </View>

      <View style={{ backgroundColor: colors.navy, borderRadius: radius.lg, padding: 20, marginTop: 20, gap: 8 }}>
        <Ionicons name="ribbon" size={30} color={colors.yellow} />
        <T w="bold" size={19} color="#fff">Unlock More Opportunities</T>
        <T size={14} color="#D5D9EA">Your free trial is active. Choose a plan to keep receiving matched customers.</T>
        <Button label="See Plans" size="md" style={{ alignSelf: 'flex-start', marginTop: 6 }} onPress={() => router.push('/business/plans')} />
      </View>
    </Screen>
  );
}
