import { ScrollView, StyleSheet, View } from 'react-native';

import { Project } from '../../data/dashboard';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';
import { radius } from '../../constants/radius';
import { AppCard, AppText } from '../ui';

interface ProjectSectionProps {
  projects: Project[];
}

export function ProjectSection({ projects }: ProjectSectionProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <AppText variant="h4">My projects</AppText>
        <AppText variant="caption" color={colors.primary}>
          {projects.length} projects
        </AppText>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.projectList}
      >
        {projects.map((project) => (
          <AppCard
            key={project.id}
            variant="outlined"
            padding={spacing.md}
            style={styles.projectCard}
          >
            <View style={styles.projectHeading}>
              <View style={[styles.projectIndicator, { backgroundColor: project.color }]} />
              <AppText variant="label" numberOfLines={1}>
                {project.name}
              </AppText>
            </View>

            <AppText variant="caption" color={colors.textSecondary}>
              {project.description}
            </AppText>

            <View style={styles.progressInfo}>
              <AppText variant="caption" color={colors.textSecondary}>
                {project.completedTasks}/{project.totalTasks} tasks
              </AppText>
              <AppText variant="caption" weight="700">
                {project.progress}%
              </AppText>
            </View>

            <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${project.progress}%`, backgroundColor: project.color },
                ]}
              />
            </View>
          </AppCard>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.md },
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  projectList: { gap: spacing.md, paddingRight: spacing.xl },
  projectCard: { width: 220, gap: spacing.md },
  projectHeading: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  projectIndicator: { width: 9, height: 9, borderRadius: radius.full },
  progressInfo: { flexDirection: 'row', justifyContent: 'space-between' },
  progressTrack: { height: 6, borderRadius: radius.full, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: radius.full },
});
