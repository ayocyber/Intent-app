import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';

import { Avatar, IconName, Screen, T } from '@/components/ui';
import { demands } from '@/data/business';
import { offers } from '@/data/mock';
import { useApp } from '@/data/store';
import { colors, radius } from '@/theme';

function Control({ icon, label, on, danger, onPress }: { icon: IconName; label: string; on?: boolean; danger?: boolean; onPress: () => void }) {
  return (
    <View style={{ alignItems: 'center', gap: 8, width: 88 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ selected: !!on }}
        onPress={onPress}
        style={{ width: 66, height: 66, borderRadius: 33, alignItems: 'center', justifyContent: 'center', backgroundColor: danger ? colors.red : on ? colors.yellow : 'rgba(255,255,255,0.14)' }}
      >
        <Ionicons name={icon} size={28} color={on ? colors.navy : '#fff'} style={danger ? { transform: [{ rotate: '135deg' }] } : undefined} />
      </Pressable>
      <T size={13} color="#fff">{label}</T>
    </View>
  );
}

/**
 * In-app call screen. The id is an offer (personal) or a customer Intent (business).
 * Preview only: ringing and the timer are simulated until a voice service is connected.
 */
export default function Call() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { account } = useApp();
  const demand = demands.find((d) => d.id === id) ?? demands[0];
  const { name, initials } = account === 'business'
    ? { name: demand.customer, initials: demand.initials }
    : (offers.find((o) => o.id === id) ?? offers[0]).respondent;
  const [seconds, setSeconds] = useState(-3); // below zero = still ringing
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const clock = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

  return (
    <Screen scroll={false} bg={colors.navy} style={{ alignItems: 'center', justifyContent: 'space-between', paddingVertical: 32 }}>
      <T w="semibold" size={14} color={colors.yellow}>Intent call</T>
      <View style={{ alignItems: 'center', gap: 12 }}>
        <Avatar initials={initials} size={132} />
        <T w="extrabold" size={26} color="#fff" style={{ textAlign: 'center' }}>{name}</T>
        <T size={17} color="#D5D9EA">{seconds < 0 ? 'Calling…' : clock}</T>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: radius.md, padding: 12, marginTop: 12 }}>
          <Ionicons name="shield-checkmark" size={20} color={colors.yellow} />
          <T size={13} color="#fff" style={{ flexShrink: 1 }}>Your phone number stays private. They cannot see it.</T>
        </View>
      </View>
      <View style={{ alignItems: 'center', gap: 20 }}>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Control icon={muted ? 'mic-off' : 'mic'} label="Mute" on={muted} onPress={() => setMuted((m) => !m)} />
          <Control icon="call" label="End" danger onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} />
          <Control icon="volume-high" label="Speaker" on={speaker} onPress={() => setSpeaker((s) => !s)} />
        </View>
        <T size={12} color="#D5D9EA">Preview: there is no real audio yet.</T>
      </View>
    </Screen>
  );
}
