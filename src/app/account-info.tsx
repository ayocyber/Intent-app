import { View } from 'react-native';

import { Notice, TitleHeader } from '@/components/biz';
import { Avatar, Card, Screen, T } from '@/components/ui';
import { me } from '@/data/mock';
import { useApp } from '@/data/store';
import { colors } from '@/theme';

export default function AccountInfo() {
  const { draft } = useApp();
  return (
    <Screen>
      <TitleHeader title="Account Info" sub="Your personal information." right={false} />
      <View style={{ alignItems: 'center', marginVertical: 12 }}><Avatar size={92} initials={me.initials} /></View>
      <Card style={{ gap: 14 }}>
        {[['Full name', me.name], ['Username', me.handle], ['Location', draft.city], ['Account type', 'Personal']].map(([l, v]) => (
          <View key={l}>
            <T size={13} color={colors.textMuted}>{l}</T>
            <T w="semibold" size={16} color={colors.navy}>{v}</T>
          </View>
        ))}
      </Card>
      <Notice icon="lock-closed" style={{ marginTop: 14 }}>Respondents never see your phone number. You chat and call inside Intent.</Notice>
    </Screen>
  );
}
