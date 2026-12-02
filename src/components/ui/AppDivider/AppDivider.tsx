import { View, type ViewStyle } from 'react-native';

import { useTheme } from '../../../theme/useTheme';

interface AppDividerProps {
  color?: string;
  thickness?: number;
  spacing?: number;
  style?: ViewStyle;
}

export function AppDivider({ color, thickness = 1, spacing = 0, style }: AppDividerProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        {
          height: thickness,
          backgroundColor: color ?? theme.colors.border,
          marginVertical: spacing,
        },
        style,
      ]}
    />
  );
}
