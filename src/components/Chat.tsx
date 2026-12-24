import { Ionicons } from '@expo/vector-icons';
import { ReactNode, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { colors, fonts, radius, shadow } from '@/theme';
import { Avatar, LogoMark, T } from './ui';

export function Bubble({
  from,
  time,
  children,
  themAvatar,
  meInitials,
}: {
  from: 'me' | 'them' | 'ai';
  time?: string;
  children: ReactNode;
  themAvatar?: ReactNode;
  meInitials?: string;
}) {
  const mine = from === 'me';
  return (
    <View style={{ flexDirection: 'row', justifyContent: mine ? 'flex-end' : 'flex-start', gap: 10, marginVertical: 8 }}>
      {!mine &&
        (from === 'ai' ? (
          <View style={styles.aiAvatar}>
            <LogoMark size={22} color={colors.ink} />
          </View>
        ) : (
          themAvatar
        ))}
      <View style={[styles.bubble, mine ? styles.mine : styles.theirs]}>
        {typeof children === 'string' ? <T size={16}>{children}</T> : children}
        {time && (
          <View style={{ flexDirection: 'row', alignSelf: mine ? 'flex-end' : 'flex-start', alignItems: 'center', gap: 4, marginTop: 6 }}>
            <T size={12} color={colors.textMuted}>{time}</T>
            {mine && <Ionicons name="checkmark-done" size={14} color={colors.navy} />}
          </View>
        )}
      </View>
      {mine && <Avatar size={38} initials={meInitials} />}
    </View>
  );
}

export function Composer({ onSend, placeholder = 'Type a message…' }: { onSend: (t: string) => void; placeholder?: string }) {
  const [text, setText] = useState('');
  const send = () => {
    if (!text.trim()) return;
    onSend(text.trim());
    setText('');
  };
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10 }}>
      <View style={styles.composer}>
        <Ionicons name="attach" size={24} color={colors.ink} />
        <View style={{ width: 1, height: 24, backgroundColor: colors.border }} />
        <TextInput
          value={text}
          onChangeText={setText}
          onSubmitEditing={send}
          placeholder={placeholder}
          placeholderTextColor={colors.textFaint}
          style={{ flex: 1, fontFamily: fonts.regular, fontSize: 16, color: colors.text, height: '100%' }}
          returnKeyType="send"
        />
        <Ionicons name="mic-outline" size={22} color={colors.ink} />
      </View>
      <Pressable onPress={send} style={[styles.send, shadow.glow]}>
        <Ionicons name="paper-plane" size={22} color={colors.ink} />
      </Pressable>
    </View>
  );
}

export function KeyboardView({ children }: { children: ReactNode }) {
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {children}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  aiAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.yellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubble: { maxWidth: '78%', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 22 },
  mine: { backgroundColor: colors.yellow, borderTopRightRadius: 8 },
  theirs: { backgroundColor: colors.surfaceAlt, borderTopLeftRadius: 8 },
  composer: {
    flex: 1,
    height: 56,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  send: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.yellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
