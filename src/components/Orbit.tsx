import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Animated, Easing, View } from 'react-native';

import { colors, shadow } from '@/theme';
import { IconName, LogoMark } from './ui';

/** The glowing logo with category icons orbiting it (splash + matching screens). */
export function Orbit({ size = 300, icons, spin = false }: { size?: number; icons: IconName[]; spin?: boolean }) {
  const [rot] = useState(() => new Animated.Value(0));
  const [pulse] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const loops = [
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, { toValue: 1, duration: 1400, useNativeDriver: true, easing: Easing.inOut(Easing.quad) }),
          Animated.timing(pulse, { toValue: 0, duration: 1400, useNativeDriver: true, easing: Easing.inOut(Easing.quad) }),
        ]),
      ),
    ];
    if (spin) {
      loops.push(Animated.loop(Animated.timing(rot, { toValue: 1, duration: 16000, useNativeDriver: true, easing: Easing.linear })));
    }
    loops.forEach((l) => l.start());
    return () => loops.forEach((l) => l.stop());
  }, [spin, rot, pulse]);

  const r = size / 2 - 34;
  const spinDeg = rot.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const counter = rot.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-360deg'] });
  const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] });

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View
        style={{
          position: 'absolute',
          width: size * 0.95,
          height: size * 0.5,
          borderRadius: size,
          borderWidth: 3,
          borderColor: colors.yellow,
          opacity: 0.5,
          transform: [{ rotate: '-12deg' }],
        }}
      />
      <Animated.View
        style={[
          {
            width: size * 0.36,
            height: size * 0.36,
            borderRadius: size,
            backgroundColor: colors.yellow,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 10,
            borderColor: colors.yellowSoft,
            transform: [{ scale }],
          },
          shadow.glow,
        ]}
      >
        <LogoMark size={size * 0.14} color={colors.ink} />
      </Animated.View>

      <Animated.View style={{ position: 'absolute', width: size, height: size, transform: [{ rotate: spinDeg }] }}>
        {icons.map((name, i) => {
          const a = (i / icons.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <Animated.View
              key={name}
              style={[
                {
                  position: 'absolute',
                  left: size / 2 + r * Math.cos(a) - 28,
                  top: size / 2 + r * Math.sin(a) * 0.78 - 28,
                  width: 56,
                  height: 56,
                  borderRadius: 28,
                  backgroundColor: '#fff',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: [{ rotate: counter }],
                },
                shadow.card,
              ]}
            >
              <Ionicons name={name} size={24} color={colors.ink} />
            </Animated.View>
          );
        })}
      </Animated.View>
    </View>
  );
}
