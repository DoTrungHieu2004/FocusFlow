import { Pressable, StyleSheet, View } from 'react-native';
import { ChevronRight, LucideIcon } from 'lucide-react-native';

import { useTheme } from '@/theme/useTheme';
import { spacing } from '@/constants/spacing';

import { AppText } from '@/components/ui';

interface Props {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  onPress: () => void;
  danger?: boolean;
  showDivider?: boolean;
}

export const ProfileMenuItem = ({
  icon: Icon,
  title,
  subtitle,
  onPress,
  danger = false,
  showDivider = true,
}: Props) => {
  const { theme } = useTheme();
  const { colors } = theme;

  const iconColor = danger ? colors.error : colors.primary;
  const textColor = danger ? colors.error : colors.text;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && { opacity: 0.65 },
        showDivider && {
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: colors.border,
        },
      ]}
    >
      <View style={[styles.iconContainer, { backgroundColor: `${iconColor}18` }]}>
        <Icon size={19} color={iconColor} />
      </View>

      <View style={styles.content}>
        <AppText variant="label" style={{ color: textColor }}>
          {title}
        </AppText>

        {subtitle ? (
          <AppText variant="caption" style={{ color: colors.textSecondary }}>
            {subtitle}
          </AppText>
        ) : null}
      </View>

      <ChevronRight size={18} color={colors.textSecondary} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { flex: 1, gap: 3 },
});
