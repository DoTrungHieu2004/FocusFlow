import { Pressable, StyleSheet, Text, View } from 'react-native';

import { spacing } from '../../constants/spacing';
import { radius } from '../../constants/radius';
import { useTheme } from '../../theme/useTheme';

export default function ThemeTestScreen() {
  const { theme, mode, isDark, setMode } = useTheme();
  const { colors } = theme;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>FocusFlow</Text>
      <Text style={{ color: colors.textSecondary }}>Current mode: {mode}</Text>

      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={{ color: colors.text }}>Theme preview</Text>
        <Text style={{ color: colors.textSecondary }}>
          {isDark ? 'Dark appearance' : 'Light appearance'}
        </Text>

        <View style={[styles.indicator, { backgroundColor: colors.primary }]} />
      </View>

      {(['system', 'light', 'dark'] as const).map((item) => (
        <Pressable
          key={item}
          onPress={() => setMode(item)}
          style={[
            styles.button,
            {
              backgroundColor: mode === item ? colors.primary : colors.success,
              borderColor: colors.border,
            },
          ]}
        >
          <Text style={{ color: mode === item ? colors.textInverse : colors.text }}>
            {item.toUpperCase()}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.xl, justifyContent: 'center', gap: spacing.md },
  title: { fontSize: 28, fontWeight: '700' },
  card: { padding: spacing.lg, borderWidth: 1, borderRadius: radius.lg, gap: spacing.md },
  indicator: { width: 48, height: 8, borderRadius: radius.full },
  button: {
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.md,
  },
});
