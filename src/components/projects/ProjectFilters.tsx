import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';
import { radius } from '../../constants/radius';

import { ProjectStatus } from '../../data/projects';

export type ProjectFilter = 'all' | ProjectStatus;

interface Props {
  selected: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
}

const filters: { label: string; value: ProjectFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'In progress', value: 'active' },
  { label: 'Completed', value: 'completed' },
  { label: 'On hold', value: 'on-hold' },
];

export default function ProjectFilters({ selected, onChange }: Props) {
  const { theme } = useTheme();
  const { colors } = theme;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {filters.map((filter) => {
        const isSelected = selected === filter.value;

        return (
          <Pressable
            key={filter.value}
            onPress={() => onChange(filter.value)}
            style={[
              styles.chip,
              {
                backgroundColor: isSelected ? colors.primary : colors.surface,
                borderColor: isSelected ? colors.primary : colors.border,
              },
            ]}
          >
            <Text style={[styles.label, { color: isSelected ? '#FFFFFF' : colors.textSecondary }]}>
              {filter.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm, paddingRight: spacing.xl },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderWidth: 1,
    borderRadius: radius.full,
  },
  label: { fontSize: 13, fontWeight: '600' },
});
