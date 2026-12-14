import { Pressable, StyleSheet, View } from 'react-native';
import { Check, Monitor, Moon, Sun } from 'lucide-react-native';

import { ThemeMode } from '../../theme/types';
import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';

import { AppText } from '../ui';

const options: {
  value: ThemeMode;
  label: string;
  icon: typeof Sun;
}[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
];

export const ThemeSelector = () => {
  const { theme, mode, setMode } = useTheme();
  const { colors } = theme;

  return (
    <View style={styles.container}>
      {options.map((option) => {
        const Icon = option.icon;
        const selected = mode === option.value;

        return (
          <Pressable
            key={option.value}
            onPress={() => void setMode(option.value)}
            style={[
              styles.option,
              {
                backgroundColor: selected ? colors.primaryTint : colors.background,
                borderColor: selected ? colors.primary : colors.border,
              },
            ]}
          >
            <Icon size={19} color={selected ? colors.primary : colors.textSecondary} />
            <AppText variant="label" style={{ color: selected ? colors.primary : colors.text }}>
              {option.label}
            </AppText>

            {selected ? <Check size={15} color={colors.primary} /> : null}
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', gap: spacing.sm },
  option: {
    flex: 1,
    minHeight: 76,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
});
