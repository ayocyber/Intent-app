import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Avatar, Card, Screen, T } from '@/components/ui';
import { chats, offers } from '@/data/mock';
import { colors } from '@/theme';

export default function Chats() {
  return (
    <Screen tab>
      <T w="extrabold" size={30} color={colors.navy} style={{ marginTop: 14 }}>Chat</T>
      <T color={colors.textMuted} style={{ marginBottom: 16 }}>Chat and call respondents without sharing your number.</T>
      <View style={{ gap: 12 }}>
        {offers.filter((o) => chats[o.id]).map((o) => {
          const last = chats[o.id].messages.at(-1);
          return (
            <Pressable key={o.id} onPress={() => router.push({ pathname: '/chat/[id]', params: { id: o.id } })}>
              <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 }}>
                <Avatar initials={o.respondent.initials} size={52} />
                <View style={{ flex: 1, gap: 2 }}>
                  <T w="bold" size={16} color={colors.navy}>{o.respondent.name}</T>
                  <T size={13} color={colors.textMuted} numberOfLines={1}>{o.title}</T>
                  <T size={14} numberOfLines={1}>{last?.text.replace(/\s+/g, ' ')}</T>
                </View>
                <T size={12} color={colors.textMuted}>{chats[o.id].ago}</T>
              </Card>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}
