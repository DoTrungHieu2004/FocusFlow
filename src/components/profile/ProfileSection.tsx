import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme/useTheme';
import { spacing } from '@/constants/spacing';

import { AppText } from '@/components/ui';

interface Props {
  title: string;
  children: ReactNode;
}

export const ProfileSection = ({ title, children }: Props) => {
  const { theme } = useTheme();
  const { colors } = theme;

  return (
    <View style={styles.container}>
      <AppText variant="label" style={[styles.title, { color: colors.textSecondary }]}>
        {title}
      </AppText>

      <View
        style={[styles.content, { backgroundColor: colors.surface, borderColor: colors.border }]}
      >
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  title: { marginLeft: spacing.xs, textTransform: 'uppercase', letterSpacing: 0.8 },
  content: { borderWidth: 1, borderRadius: 16, paddingHorizontal: spacing.md },
});
