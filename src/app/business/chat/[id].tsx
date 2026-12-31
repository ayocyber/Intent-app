import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { Modal, Pressable, ScrollView, ScrollViewInstance, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PropertyCard } from '@/components/biz';
import { Bubble, Composer, KeyboardView } from '@/components/Chat';
import { Avatar, Button, Chip, T } from '@/components/ui';
import { business, conversations, demands, properties, upcomingDays, viewingTimes } from '@/data/business';
import { useApp } from '@/data/store';
import { colors, radius } from '@/theme';

interface Msg { id: string; from: 'me' | 'them'; text: string; time: string; propertyId?: string }

const seed: Msg[] = [
  { id: 's1', from: 'them', text: "Hi, I'm interested in a 3-bedroom apartment in Lekki. Do you have any available options?", time: '9:12 AM' },
  { id: 's2', from: 'me', text: 'Hello Chioma, thank you for your interest. Here is a good option in Lekki.', time: '9:15 AM', propertyId: 'p1' },
  { id: 's3', from: 'them', text: 'Great! Can we schedule a viewing this weekend?', time: '9:23 AM' },
];

export default function BusinessChat() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const d = demands.find((x) => x.id === id) ?? demands[0];
  const { setViewing } = useApp();
  const [msgs, setMsgs] = useState<Msg[]>(() =>
    d.id === 'd1' ? seed : [
      { id: 's1', from: 'them', text: d.quote, time: '9:12 AM' },
      { id: 's2', from: 'them', text: conversations.find((c) => c.demandId === d.id)?.last ?? 'Hello', time: '9:20 AM' },
    ],
  );
  const [sheet, setSheet] = useState(false);
  const days = upcomingDays(4);
  const [day, setDay] = useState(days[0]);
  const [time, setTime] = useState(viewingTimes[0]);
  const scroll = useRef<ScrollViewInstance>(null);

  const send = (text: string, propertyId?: string) => {
    setMsgs((m) => [...m, { id: `m${m.length}`, from: 'me', text, propertyId, time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) }]);
    setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 50);
  };
  const confirm = () => {
    setSheet(false);
    setViewing(d.id, { day, time, status: 'confirmed' });
    send(`Your viewing is confirmed for ${day} at ${time}.`);
    router.push({ pathname: '/business/viewing/[id]', params: { id: d.id } });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <KeyboardView>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 12 }}>
          <Pressable accessibilityLabel="Go back" hitSlop={12} onPress={() => (router.canGoBack() ? router.back() : router.replace('/business'))}>
            <Ionicons name="chevron-back" size={26} color={colors.ink} />
          </Pressable>
          <Avatar initials={d.initials} size={46} />
          <View style={{ flex: 1 }}>
            <T w="bold" size={17} color={colors.navy}>{d.customer}</T>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.yellowDeep }} />
              <T size={13} color={colors.textMuted}>Active now</T>
            </View>
          </View>
          <Pressable accessibilityLabel={`Call ${d.customer}`} onPress={() => router.push({ pathname: '/call/[id]', params: { id: d.id } })} style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.yellow, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="call" size={20} color={colors.navy} />
          </Pressable>
        </View>
        <Pressable onPress={() => router.push({ pathname: '/business/intent/[id]', params: { id: d.id } })} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginHorizontal: 16, padding: 12, borderRadius: radius.md, backgroundColor: colors.yellowSoft }}>
          <Ionicons name="locate" size={22} color={colors.navy} />
          <View style={{ flex: 1 }}>
            <T w="bold" size={14} color={colors.navy}>{d.title}</T>
            <T size={12} color={colors.textMuted}>{d.budget} • {d.timeline}</T>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.navy} />
        </Pressable>

        <ScrollView ref={scroll} contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 10 }}>
          {msgs.map((m) => {
            const p = properties.find((x) => x.id === m.propertyId);
            return (
              <View key={m.id}>
                <Bubble from={m.from} time={m.time} meInitials={business.initials} themAvatar={<Avatar initials={d.initials} size={38} />}>{m.text}</Bubble>
                {p && <PropertyCard p={p} />}
              </View>
            );
          })}
        </ScrollView>

        <View style={{ paddingHorizontal: 16 }}>
          {d.status !== 'fulfilled' && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
              <Chip label="Schedule Viewing" icon="calendar-outline" onPress={() => setSheet(true)} />
              <Chip label="Share Property" icon="share-social-outline" onPress={() => router.push({ pathname: '/business/respond/[id]', params: { id: d.id } })} />
            </ScrollView>
          )}
          <Composer onSend={send} />
        </View>
      </KeyboardView>

      <Modal visible={sheet} transparent animationType="slide" onRequestClose={() => setSheet(false)}>
        <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(11,20,66,0.45)' }}>
          <Pressable accessibilityLabel="Close" style={{ flex: 1 }} onPress={() => setSheet(false)} />
          <SafeAreaView edges={['bottom']} style={{ backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28 }}>
            <View style={{ padding: 20, gap: 14 }}>
              <T w="extrabold" size={21} color={colors.navy}>Schedule Viewing</T>
              <T w="semibold" size={14}>Choose a date</T>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {days.map((x) => <Chip key={x} label={x} active={x === day} onPress={() => setDay(x)} />)}
              </View>
              <T w="semibold" size={14}>Choose a time</T>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {viewingTimes.map((x) => <Chip key={x} label={x} active={x === time} onPress={() => setTime(x)} />)}
              </View>
              <Button label="Confirm Viewing" icon={null} leftIcon="checkmark" onPress={confirm} />
            </View>
          </SafeAreaView>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
