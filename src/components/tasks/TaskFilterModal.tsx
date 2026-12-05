import { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { SlidersHorizontal, X } from 'lucide-react-native';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';
import { radius } from '../../constants/radius';

import { TaskPriority } from '../../data/tasks';

export type PriorityFilter = 'all' | TaskPriority;
export type TaskSort = 'dueDate' | 'priority';

export interface TaskFilterOptions {
  priority: PriorityFilter;
  sort: TaskSort;
}

interface TaskFilterModalProps {
  visible: boolean;
  value: TaskFilterOptions;
  onClose: () => void;
  onApply: (options: TaskFilterOptions) => void;
  onReset: () => void;
}

const priorityOptions: { label: string; value: PriorityFilter }[] = [
  { label: 'All priorities', value: 'all' },
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
  { label: 'Low', value: 'low' },
];

const sortOptions: { label: string; value: TaskSort }[] = [
  { label: 'Due date', value: 'dueDate' },
  { label: 'Priority', value: 'priority' },
];

export default function TaskFilterModal({
  visible,
  value,
  onClose,
  onApply,
  onReset,
}: TaskFilterModalProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  const [draft, setDraft] = useState(value);

  useEffect(() => {
    if (visible) setDraft(value);
  }, [visible, value]);

  const renderOption = <T extends string>(
    label: string,
    optionValue: T,
    selectedValue: T,
    onSelect: (nextValue: T) => void,
  ) => {
    const active = optionValue === selectedValue;

    return (
      <Pressable
        key={optionValue}
        onPress={() => onSelect(optionValue)}
        style={[
          styles.option,
          {
            backgroundColor: active ? colors.primaryTint : colors.surface,
            borderColor: active ? colors.primary : colors.border,
          },
        ]}
      >
        <Text
          style={[styles.optionText, { color: active ? colors.primary : colors.textSecondary }]}
        >
          {label}
        </Text>
      </Pressable>
    );
  };

  const handleReset = () => {
    const defaultOptions: TaskFilterOptions = {
      priority: 'all',
      sort: 'dueDate',
    };

    setDraft(defaultOptions);
    onReset();
  };

  const handleApply = () => {
    onApply(draft);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />

        <View style={[styles.sheet, { backgroundColor: colors.background }]}>
          <View style={styles.header}>
            <View style={styles.titleGroup}>
              <SlidersHorizontal size={20} color={colors.primary} />
              <Text style={[styles.title, { color: colors.text }]}>Filters & sort</Text>
            </View>

            <Pressable onPress={onClose} hitSlop={8}>
              <X size={21} color={colors.text} />
            </Pressable>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Priority</Text>

            <View style={styles.options}>
              {priorityOptions.map((option) =>
                renderOption(option.label, option.value, draft.priority, (priority) =>
                  setDraft((current) => ({ ...current, priority })),
                ),
              )}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Sort by</Text>

            <View style={styles.options}>
              {sortOptions.map((option) =>
                renderOption(option.label, option.value, draft.sort, (sort) =>
                  setDraft((current) => ({ ...current, sort })),
                ),
              )}
            </View>
          </View>

          <View style={[styles.footer, { borderTopColor: colors.border }]}>
            <Pressable onPress={handleReset} style={styles.resetButton}>
              <Text style={[styles.resetText, { color: colors.textSecondary }]}>Reset</Text>
            </Pressable>

            <Pressable
              onPress={handleApply}
              style={[styles.applyButton, { backgroundColor: colors.primary }]}
            >
              <Text style={styles.applyText}>Apply filters</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(15, 23, 42, 0.45)' },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: spacing.xl,
    paddingBottom: spacing['4xl'],
    gap: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
  },
  titleGroup: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  title: { fontSize: 19, fontWeight: '700' },
  section: { paddingHorizontal: spacing.xl, gap: spacing.md },
  sectionTitle: { fontSize: 14, fontWeight: '700' },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  option: {
    minHeight: 48,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderRadius: radius.md,
    justifyContent: 'center',
  },
  optionText: { fontSize: 12, fontWeight: '600' },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  resetButton: { flex: 1, height: 48, alignItems: 'center', justifyContent: 'center' },
  resetText: { fontSize: 13, fontWeight: '600' },
  applyButton: {
    flex: 2,
    height: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
});
