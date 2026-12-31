import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ReactNode, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TextProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { business } from '@/data/business';
import { useApp } from '@/data/store';
import { colors, fonts, radius, shadow } from '@/theme';

type IconName = keyof typeof Ionicons.glyphMap;
export type { IconName };

/* ---------- Text ---------- */

type Weight = keyof typeof fonts;

export function T({
  w = 'regular',
  size = 15,
  color = colors.text,
  style,
  ...rest
}: TextProps & { w?: Weight; size?: number; color?: string; style?: StyleProp<TextStyle> }) {
  return (
    <Text
      {...rest}
      style={[{ fontFamily: fonts[w], fontSize: size, color, lineHeight: Math.round(size * 1.35) }, style]}
    />
  );
}

/* ---------- Logo ---------- */

export function LogoMark({ size = 28, color = colors.yellow }: { size?: number; color?: string }) {
  const barW = size * 0.42;
  return (
    <View style={{ flexDirection: 'row', width: size * 1.15, height: size * 0.62, alignItems: 'center' }}>
      {[0, 1].map((i) => (
        <View
          key={i}
          style={{
            width: barW,
            height: size * 0.62,
            backgroundColor: color,
            borderRadius: size * 0.08,
            transform: [{ skewX: '-28deg' }],
            marginLeft: i === 0 ? size * 0.1 : size * 0.12,
          }}
        />
      ))}
    </View>
  );
}

export function Logo({ size = 30, tagline = true, center = false }: { size?: number; tagline?: boolean; center?: boolean }) {
  return (
    <View style={{ alignItems: center ? 'center' : 'flex-start' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: size * 0.3 }}>
        <LogoMark size={size} />
        <T w="bold" size={size} color={colors.ink} style={{ lineHeight: size * 1.15, letterSpacing: -0.5 }}>
          Intent
        </T>
      </View>
      {tagline && (
        <T
          size={Math.max(11, size * 0.42)}
          color={colors.navy}
          style={{ marginLeft: center ? 0 : size * 1.45, marginTop: -2 }}
        >
          Make what you need happen.
        </T>
      )}
    </View>
  );
}

/* ---------- Layout ---------- */

export function Screen({
  children,
  scroll = true,
  style,
  footer,
  bg = colors.surface,
  tab = false,
}: {
  children: ReactNode;
  scroll?: boolean;
  style?: StyleProp<ViewStyle>;
  footer?: ReactNode;
  bg?: string;
  /** Set on bottom-navigation screens, where the tab bar already covers the bottom inset. */
  tab?: boolean;
}) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }} edges={tab ? ['top', 'left', 'right'] : ['top', 'left', 'right', 'bottom']}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={[{ paddingHorizontal: 20, paddingBottom: 32 }, style]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1, paddingHorizontal: 20 }, style]}>{children}</View>
      )}
      {footer ? <View style={{ paddingHorizontal: 20, paddingBottom: 8 }}>{footer}</View> : null}
    </SafeAreaView>
  );
}

export function Avatar({ initials = 'EE', size = 44, bg = colors.navy }: { initials?: string; size?: number; bg?: string }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: bg,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: colors.yellowSoft,
      }}
    >
      <T w="bold" size={size * 0.36} color={colors.yellow}>
        {initials}
      </T>
    </View>
  );
}

export function AppHeader({
  back = true,
  tagline = true,
  right = true,
  onClose,
}: {
  back?: boolean;
  tagline?: boolean;
  right?: boolean;
  onClose?: () => void;
}) {
  const { account, home } = useApp();
  const biz = account === 'business';
  return (
    <View style={styles.header}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        {back && (
          <Pressable hitSlop={12} onPress={() => (router.canGoBack() ? router.back() : router.replace(home))}>
            <Ionicons name="chevron-back" size={26} color={colors.ink} />
          </Pressable>
        )}
        <Logo size={26} tagline={tagline} />
      </View>
      {onClose ? (
        <Pressable onPress={onClose} style={styles.closeBtn} hitSlop={8}>
          <Ionicons name="close" size={22} color={colors.ink} />
        </Pressable>
      ) : right ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <Pressable hitSlop={8} onPress={() => router.push(biz ? '/business/notifications' : '/notifications')}>
            <Ionicons name="notifications-outline" size={26} color={colors.ink} />
            <View style={styles.dot} />
          </Pressable>
          <Pressable accessibilityLabel="Profile" onPress={() => router.push(biz ? '/business/account' : '/profile')}>
            <Avatar initials={biz ? business.initials : undefined} />
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

/* ---------- Buttons ---------- */

type BtnVariant = 'primary' | 'navy' | 'outline' | 'ghost' | 'danger';

export function Button({
  label,
  onPress,
  variant = 'primary',
  icon = 'arrow-forward',
  leftIcon,
  loading,
  disabled,
  style,
  size = 'lg',
}: {
  label: string;
  onPress?: () => void;
  variant?: BtnVariant;
  icon?: IconName | null;
  leftIcon?: IconName;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  size?: 'lg' | 'md' | 'sm';
}) {
  const bg =
    variant === 'primary' ? colors.yellow : variant === 'navy' ? colors.navy : variant === 'danger' ? colors.red : 'transparent';
  const fg = variant === 'navy' || variant === 'danger' ? '#fff' : colors.ink;
  const h = size === 'lg' ? 58 : size === 'md' ? 48 : 38;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        {
          height: h,
          borderRadius: radius.pill,
          backgroundColor: bg,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          gap: 8,
          paddingHorizontal: size === 'sm' ? 14 : 20,
          borderWidth: variant === 'outline' ? 1.5 : 0,
          borderColor: colors.border,
          opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
        },
        variant === 'primary' && !disabled ? shadow.glow : null,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <>
          {leftIcon && <Ionicons name={leftIcon} size={size === 'sm' ? 16 : 20} color={fg} />}
          <T w="semibold" size={size === 'lg' ? 18 : size === 'md' ? 16 : 14} color={fg}>
            {label}
          </T>
          {icon && <Ionicons name={icon} size={size === 'sm' ? 16 : 20} color={fg} />}
        </>
      )}
    </Pressable>
  );
}

export function LinkText({ children, onPress }: { children: ReactNode; onPress?: () => void }) {
  return (
    <T w="semibold" color={colors.link} onPress={onPress}>
      {children}
    </T>
  );
}

/* ---------- Inputs ---------- */

export function Field({
  icon,
  secure,
  prefix,
  ...props
}: TextInputProps & { icon: IconName; secure?: boolean; prefix?: ReactNode }) {
  const [hidden, setHidden] = useState(!!secure);
  const [focused, setFocused] = useState(false);
  return (
    <View style={[styles.field, focused && { borderColor: colors.yellowDeep }]}>
      <Ionicons name={icon} size={22} color={colors.navy} />
      {prefix}
      <TextInput
        placeholderTextColor={colors.textFaint}
        secureTextEntry={hidden}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={styles.fieldInput}
        {...props}
      />
      {secure && (
        <Pressable onPress={() => setHidden((h) => !h)} hitSlop={8}>
          <Ionicons name={hidden ? 'eye-off-outline' : 'eye-outline'} size={22} color={colors.textMuted} />
        </Pressable>
      )}
    </View>
  );
}

export function Checkbox({ checked, onToggle, children }: { checked: boolean; onToggle: () => void; children: ReactNode }) {
  return (
    <Pressable onPress={onToggle} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      <View
        style={{
          width: 22,
          height: 22,
          borderRadius: 6,
          borderWidth: 1.5,
          borderColor: checked ? colors.navy : colors.textFaint,
          backgroundColor: checked ? colors.navy : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {checked && <Ionicons name="checkmark" size={16} color="#fff" />}
      </View>
      <View style={{ flex: 1 }}>{children}</View>
    </Pressable>
  );
}

/* ---------- Segmented (Personal / Business) ---------- */

export function Segmented<K extends string>({
  options,
  value,
  onChange,
}: {
  options: { key: K; label: string; icon: IconName }[];
  value: K;
  onChange: (k: K) => void;
}) {
  return (
    <View style={styles.segment}>
      {options.map((o) => {
        const active = o.key === value;
        return (
          <Pressable
            key={o.key}
            onPress={() => onChange(o.key)}
            style={[styles.segmentItem, active && { backgroundColor: colors.navy }]}
          >
            <Ionicons name={o.icon} size={20} color={active ? '#fff' : colors.navy} />
            <T w="medium" size={15} color={active ? '#fff' : colors.navy}>
              {o.label}
            </T>
          </Pressable>
        );
      })}
    </View>
  );
}

/* ---------- Cards, chips, pills ---------- */

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Chip({
  label,
  icon,
  active,
  onPress,
}: {
  label: string;
  icon?: IconName;
  active?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        active && { backgroundColor: colors.navy, borderColor: colors.navy },
      ]}
    >
      {icon && <Ionicons name={icon} size={16} color={active ? '#fff' : colors.navy} />}
      <T w="medium" size={14} color={active ? '#fff' : colors.text}>
        {label}
      </T>
    </Pressable>
  );
}

export function Pill({
  label,
  icon,
  tone = 'yellow',
}: {
  label: string;
  icon?: IconName;
  tone?: 'yellow' | 'grey' | 'navy' | 'red';
}) {
  const map = {
    yellow: { bg: colors.yellowSoft, fg: colors.ink },
    grey: { bg: colors.surfaceAlt, fg: colors.textMuted },
    navy: { bg: colors.navySoft, fg: colors.navy },
    red: { bg: '#FDECEC', fg: colors.red },
  }[tone];
  return (
    <View style={[styles.pill, { backgroundColor: map.bg }]}>
      {icon && <Ionicons name={icon} size={14} color={map.fg} />}
      <T w="medium" size={13} color={map.fg}>
        {label}
      </T>
    </View>
  );
}

/** Stand-in for photography until real images/uploads are wired in. */
export function MediaTile({
  icon,
  height = 120,
  width,
  style,
  children,
}: {
  icon: IconName;
  height?: number;
  width?: number | `${number}%`;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
}) {
  return (
    <LinearGradient
      colors={[colors.yellowTint, '#FFEFA0']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[{ height, width, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }, style]}
    >
      <Ionicons name={icon} size={Math.min(56, height * 0.4)} color={colors.navy} style={{ opacity: 0.85 }} />
      {children}
    </LinearGradient>
  );
}

export function Divider() {
  return <View style={{ height: 1, backgroundColor: colors.border }} />;
}

export function SectionTitle({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return (
    <T w="bold" size={20} color={colors.ink} style={[{ marginTop: 24, marginBottom: 12 }, style]}>
      {children}
    </T>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  dot: {
    position: 'absolute',
    top: 1,
    right: 1,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.red,
    borderWidth: 1.5,
    borderColor: '#fff',
  },
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: 58,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    paddingHorizontal: 16,
    backgroundColor: colors.surface,
  },
  fieldInput: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.text,
    height: '100%',
  },
  segment: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.pill,
    padding: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  segmentItem: {
    flex: 1,
    height: 50,
    borderRadius: radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    ...shadow.card,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
});
