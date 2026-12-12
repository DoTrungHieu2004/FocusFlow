import { StyleSheet, View } from 'react-native';
import { FolderKanban } from 'lucide-react-native';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';

import { Project } from '../../data/projects';

import { AppBadge, AppCard, AppText } from '../ui';

interface ProjectProgressItem extends Project {
  progress: number;
}

interface Props {
  projects: ProjectProgressItem[];
}

export const ProjectProgressList = ({ projects }: Props) => {
  const { theme } = useTheme();
  const { colors } = theme;

  const visibleProjects = projects.slice(0, 4);

  return (
    <AppCard style={styles.card}>
      <View style={styles.heading}>
        <View style={styles.titleContainer}>
          <AppText variant="label">Project progress</AppText>
          <AppText variant="caption" style={{ color: colors.textSecondary }}>
            Track your ongoing projects
          </AppText>
        </View>

        <FolderKanban size={20} color={colors.primary} />
      </View>

      {visibleProjects.length === 0 ? (
        <AppText variant="bodySmall" style={{ color: colors.textSecondary }}>
          No projects available
        </AppText>
      ) : (
        visibleProjects.map((project) => (
          <View style={styles.projectItem} key={project.id}>
            <View style={styles.projectHeader}>
              <View style={styles.projectInfo}>
                <View style={[styles.projectDot, { backgroundColor: project.color }]} />
                <AppText variant="label" numberOfLines={1}>
                  {project.name}
                </AppText>
              </View>
              <AppText variant="label">{project.progress}%</AppText>
            </View>

            <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
              <View
                style={[
                  styles.projectFill,
                  { width: `${project.progress}%`, backgroundColor: project.color },
                ]}
              />
            </View>

            <View style={styles.projectFooter}>
              <AppText variant="caption" style={{ color: colors.textSecondary }}>
                {project.totalTasks} tasks completed
              </AppText>

              <AppBadge
                variant={
                  project.status === 'completed'
                    ? 'success'
                    : project.status === 'on-hold'
                      ? 'warning'
                      : 'primary'
                }
                label={
                  project.status === 'on-hold'
                    ? 'On hold'
                    : project.status === 'completed'
                      ? 'Completed'
                      : 'Active'
                }
              />
            </View>
          </View>
        ))
      )}
    </AppCard>
  );
};

const styles = StyleSheet.create({
  card: { padding: spacing.lg, gap: spacing.lg },
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  titleContainer: { gap: spacing.xs },
  projectItem: { gap: spacing.sm },
  projectHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  projectInfo: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  projectDot: { width: 9, height: 9, borderRadius: 5 },
  progressTrack: { height: 7, borderRadius: 8, overflow: 'hidden' },
  projectFill: { height: '100%', borderRadius: 8 },
  projectFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
});
