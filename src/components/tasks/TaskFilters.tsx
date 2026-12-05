import { ScrollView, StyleSheet } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';

export type TaskFilter = 'all' | 'today' | 'upcoming' | 'completed';

interface TaskFiltersProps {
  selected: TaskFilter;
  onChange: (filter: TaskFilter) => void;
}

const filters: { label: string; value: TaskFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Today', value: 'today' },
  { label: 'Upcoming', value: 'upcoming' },
  { label: 'Completed', value: 'completed' },
];

export default function TaskFilters({ selected, onChange }: TaskFiltersProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    ></ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
});
