
export const typography = {
  title: { fontSize: 50, fontWeight: '700' as const },
  subtitle: { fontSize: 18, fontWeight: '600' as const },
  body: { fontSize: 16, fontWeight: '400' as const },
  small: { fontSize: 14, fontWeight: '400' as const },
};

export type TypographyName = keyof typeof typography;
