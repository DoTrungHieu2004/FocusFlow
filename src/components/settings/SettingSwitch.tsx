import { StyleSheet, Switch, View } from 'react-native';

import { useTheme } from '@/theme/useTheme';
import { spacing } from '@/constants/spacing';

import { AppText } from '@/components/ui';

interface SettingSwitchProps {
  title: string;
  subtitle: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}

export const SettingSwitch = ({ title, subtitle, value, onValueChange }: SettingSwitchProps) => {
  const { theme } = useTheme();
  const { colors } = theme;

  return (
    <View style={[styles.settingRow, { borderBottomColor: colors.border }]}>
      <View style={styles.settingInfo}>
        <AppText variant="label">{title}</AppText>
        <AppText variant="caption" style={{ color: colors.textSecondary }}>
          {subtitle}
        </AppText>
      </View>

      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  settingRow: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  settingInfo: { flex: 1, gap: 4 },
});
