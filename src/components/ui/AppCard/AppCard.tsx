import { StyleSheet, View, type ViewProps } from 'react-native';

import { spacing } from '../../../constants/spacing';
import { radius } from '../../../constants/radius';
import { useTheme } from '../../../theme/useTheme';

interface AppCardProps extends ViewProps {
  variant?: 'outlined' | 'elevated';
  padding?: number;
}

export function AppCard({
  variant = 'outlined',
  padding = spacing.lg,
  style,
  children,
  ...props
}: AppCardProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  return (
    <View
      {...props}
      style={[
        styles.card,
        {
          backgroundColor: variant === 'elevated' ? colors.surfaceElevated : colors.surface,
          borderColor: colors.border,
          padding,
          borderWidth: variant === 'outlined' ? 1 : 0,
        },
        variant === 'elevated' && styles.elevated,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderColor: radius.lg },
  elevated: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
});
