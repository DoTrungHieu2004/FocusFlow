import { ReactNode } from 'react';
import { type TextStyle, type TextProps, Text } from 'react-native';

import { useTheme } from '../../../theme/useTheme';

type TextVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'bodySmall' | 'caption' | 'label';

interface AppTextProps extends TextProps {
  variant?: TextVariant;
  color?: string;
  weight?: TextStyle['fontWeight'];
  align?: TextStyle['textAlign'];
  children: ReactNode;
}

const variants: Record<TextVariant, TextStyle> = {
  h1: { fontSize: 32, fontWeight: '700', lineHeight: 40 },
  h2: { fontSize: 28, fontWeight: '700', lineHeight: 36 },
  h3: { fontSize: 24, fontWeight: '600', lineHeight: 32 },
  h4: { fontSize: 20, fontWeight: '600', lineHeight: 28 },
  body: { fontSize: 16, fontWeight: '400', lineHeight: 24 },
  bodySmall: { fontSize: 14, fontWeight: '400', lineHeight: 20 },
  caption: { fontSize: 12, fontWeight: '400', lineHeight: 16 },
  label: { fontSize: 14, fontWeight: '600', lineHeight: 20 },
};

export function AppText({
  variant = 'body',
  color,
  weight,
  align,
  style,
  children,
  ...props
}: AppTextProps) {
  const { theme } = useTheme();

  return (
    <Text
      {...props}
      style={[
        variants[variant],
        {
          color: color ?? theme.colors.text,
          fontWeight: weight ?? variants[variant].fontWeight,
          textAlign: align,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
