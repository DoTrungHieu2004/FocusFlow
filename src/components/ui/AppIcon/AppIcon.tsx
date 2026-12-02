import { LucideIcon } from 'lucide-react-native';

import { useTheme } from '../../../theme/useTheme';

interface AppIconProps {
  icon: LucideIcon;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function AppIcon({ icon: Icon, size = 20, color, strokeWidth = 2 }: AppIconProps) {
  const { theme } = useTheme();

  return <Icon size={size} color={color ?? theme.colors.text} strokeWidth={strokeWidth} />;
}
