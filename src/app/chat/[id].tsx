import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, ScrollView, ScrollViewInstance, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Bubble, Composer, KeyboardView } from '@/components/Chat';
import { AppHeader, Avatar, Chip, MediaTile, T } from '@/components/ui';
import { chats, offers } from '@/data/mock';
import type { ChatMessage } from '@/data/types';
import { colors, formatNaira, radius } from '@/theme';

export default function Chat() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const offer = offers.find((o) => o.id === id) ?? offers[0];
  const r = offer.respondent;
  const [msgs, setMsgs] = useState<ChatMessage[]>(chats[offer.id]?.messages ?? []);
  const scroll = useRef<ScrollViewInstance>(null);

  const send = (text: string) => {
    setMsgs((m) => [...m, { id: `m${m.length + 1}`, from: 'me', text, time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) }]);
    setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 50);
  };

  const themAvatar = <Avatar initials={r.initials} size={38} />;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <KeyboardView>
        <View style={{ paddingHorizontal: 20 }}>
          <AppHeader />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingVertical: 12, borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.border }}>
          <Avatar initials={r.initials} size={52} />
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <T w="bold" size={17}>{r.name}</T>
              {r.verified && <Ionicons name="checkmark-circle" size={16} color={colors.verified} />}
            </View>
            <T size={13} color={colors.textMuted}>{r.kind} • {r.city}</T>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.yellowDeep }} />
              <T size={12} color={colors.textMuted}>Online now</T>
            </View>
          </View>
          <Pressable accessibilityLabel={`Call ${r.name}`} onPress={() => router.push({ pathname: '/call/[id]', params: { id: offer.id } })} style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.yellow, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="call" size={20} color={colors.navy} />
          </Pressable>
          <Pressable style={{ width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="ellipsis-vertical" size={18} color={colors.ink} />
          </Pressable>
        </View>

        <ScrollView ref={scroll} contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}>
          <View style={{ alignSelf: 'center', backgroundColor: colors.surfaceAlt, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 6, marginBottom: 6 }}>
            <T size={13} color={colors.textMuted}>Today</T>
          </View>
          {msgs.map((m) => (
            <Bubble key={m.id} from={m.from} time={m.time} themAvatar={themAvatar}>
              {m.offerId ? (
                <View style={{ gap: 10 }}>
                  <T size={16}>{m.text}</T>
                  <View style={{ flexDirection: 'row', gap: 10, backgroundColor: '#fff', borderRadius: radius.md, padding: 8 }}>
                    <MediaTile icon="home" width={76} height={96} />
                    <View style={{ flex: 1, gap: 4 }}>
                      <T w="semibold" size={14}>{offer.title}</T>
                      <T w="extrabold" size={15}>{formatNaira(offer.price)}</T>
                      <Pressable onPress={() => router.push({ pathname: '/offer/[id]', params: { id: offer.id } })}>
                        <T w="semibold" size={13} color={colors.link}>View Offer →</T>
                      </Pressable>
                    </View>
                  </View>
                </View>
              ) : (
                m.text
              )}
            </Bubble>
          ))}
        </ScrollView>

        <View style={{ paddingHorizontal: 16 }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            <Chip label="Schedule Viewing" icon="calendar-outline" onPress={() => send('Can we schedule a viewing?')} />
            <Chip label="More Info" icon="information-circle-outline" onPress={() => send('Please share more information.')} />
          </ScrollView>
          <Composer onSend={send} />
        </View>
      </KeyboardView>
    </SafeAreaView>
  );
}
