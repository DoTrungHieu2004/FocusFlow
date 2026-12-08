import { StyleSheet, Text, View } from 'react-native';
import { CircleCheck, Clock3, FolderKanban } from 'lucide-react-native';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';
import { radius } from '../../constants/radius';

import { Project } from '../../data/projects';

interface Props {
  projects: Project[];
}

export default function ProjectOverview({ projects }: Props) {
  const { theme } = useTheme();
  const { colors } = theme;

  const active = projects.filter((item) => item.status === 'active').length;
  const completed = projects.filter((item) => item.status === 'completed').length;

  const stats = [
    { label: 'Total', value: projects.length, icon: FolderKanban },
    { label: 'Active', value: active, icon: Clock3 },
    { label: 'Completed', value: completed, icon: CircleCheck },
  ];

  return (
    <View style={styles.container}>
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <View
            key={item.label}
            style={[
              styles.statCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Icon size={19} color={colors.primary} />
            <View>
              <Text style={[styles.value, { color: colors.text }]}>{item.value}</Text>
              <Text style={[styles.label, { color: colors.textSecondary }]}>{item.label}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', gap: spacing.sm },
  statCard: {
    flex: 1,
    minHeight: 86,
    padding: spacing.md,
    borderWidth: 1,
    borderRadius: radius.lg,
    gap: spacing.sm,
    justifyContent: 'space-between',
  },
  value: { fontSize: 20, fontWeight: '700' },
  label: { fontSize: 12 },
});
