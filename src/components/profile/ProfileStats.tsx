import { StyleSheet, View } from 'react-native';
import { CheckCircle2, FolderKanban, Target } from 'lucide-react-native';

import { useTheme } from '@/theme/useTheme';
import { spacing } from '@/constants/spacing';

import { AppCard, AppText } from '@/components/ui';

interface Props {
  completedTasks: number;
  totalProjects: number;
  completionRate: number;
}

export const ProfileStats = ({ completedTasks, totalProjects, completionRate }: Props) => {
  const { theme } = useTheme();
  const { colors } = theme;

  const stats = [
    { label: 'Completed', value: completedTasks, icon: CheckCircle2, color: colors.success },
    { label: 'Projects', value: `${completionRate}%`, icon: FolderKanban, color: colors.primary },
    { label: 'Completion', value: `${completionRate}%`, icon: Target, color: colors.warning },
  ];

  return (
    <View style={styles.container}>
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <AppCard key={item.label} style={styles.card}>
            <Icon size={20} color={item.color} />
            <AppText variant="h3">{item.value}</AppText>
            <AppText variant="caption" style={{ color: colors.textSecondary }}>
              {item.label}
            </AppText>
          </AppCard>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', gap: spacing.sm },
  card: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xs,
    gap: spacing.sm,
  },
});
