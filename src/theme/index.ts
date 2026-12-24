// Intent design tokens: yellow + navy only. Client feedback (Dec 2026): no green;
// success, active and online states use yellow. Red is only for destructive actions.

export const colors = {
  yellow: '#FFE01B',
  yellowDeep: '#F5C800',
  yellowSoft: '#FFF8D6',
  yellowTint: '#FFFBEA',
  navy: '#0B1442',
  ink: '#0E0E12',
  text: '#1B1F3B',
  textMuted: '#5B6180',
  textFaint: '#9AA0B8',
  border: '#E6E8F0',
  surface: '#FFFFFF',
  surfaceAlt: '#F5F6FA',
  link: '#0B1442',
  navySoft: '#E9EBF5',
  red: '#EF4444',
  verified: '#1D8BF1',
};

export const radius = {
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
  pill: 999,
};

export const spacing = (n: number) => n * 4;

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  extrabold: 'Inter_800ExtraBold',
};

export const shadow = {
  card: {
    shadowColor: '#0B1442',
    shadowOpacity: 0.06,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  glow: {
    shadowColor: '#F5C800',
    shadowOpacity: 0.45,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
};

export const formatNaira = (n: number) => '₦' + n.toLocaleString('en-NG');

export const formatNairaShort = (n: number) =>
  n >= 1_000_000_000
    ? `₦${+(n / 1_000_000_000).toFixed(1)}B`
    : n >= 1_000_000
      ? `₦${+(n / 1_000_000).toFixed(1)}M`
      : formatNaira(n);
