import { Ionicons } from '@expo/vector-icons';
import { ReactNode } from 'react';
import { Modal, Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, radius } from '@/theme';
import { Pill, T } from './ui';

export function Sheet({ visible, title, onClose, children }: { visible: boolean; title: string; onClose: () => void; children: ReactNode }) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(11,20,66,0.45)' }}>
        <Pressable accessibilityLabel="Close" style={{ flex: 1 }} onPress={onClose} />
        <SafeAreaView edges={['bottom']} style={{ backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28 }}>
          <View style={{ padding: 20, gap: 14 }}>
            <T w="extrabold" size={21} color={colors.navy}>{title}</T>
            {children}
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

export interface Option { label: string; sub?: string; soon?: boolean }

/** Pick one value. Options marked `soon` are visible but cannot be chosen yet. */
export function OptionList({ options, value, onPick }: { options: Option[]; value: string; onPick: (label: string) => void }) {
  return (
    <View style={{ gap: 10 }}>
      {options.map((o) => {
        const on = o.label === value;
        return (
          <Pressable
            key={o.label}
            accessibilityRole="radio"
            accessibilityState={{ checked: on, disabled: !!o.soon }}
            disabled={o.soon}
            onPress={() => onPick(o.label)}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: radius.md, borderWidth: 1.5, borderColor: on ? colors.yellow : colors.border, backgroundColor: on ? colors.yellowTint : '#fff' }}
          >
            <View style={{ flex: 1 }}>
              <T w="semibold" size={16} color={o.soon ? colors.textMuted : colors.navy}>{o.label}</T>
              {o.sub && <T size={13} color={colors.textMuted}>{o.sub}</T>}
            </View>
            {o.soon ? <Pill label="Soon" tone="grey" /> : <Ionicons name={on ? 'checkmark-circle' : 'ellipse-outline'} size={24} color={on ? colors.navy : colors.textFaint} />}
          </Pressable>
        );
      })}
    </View>
  );
}
