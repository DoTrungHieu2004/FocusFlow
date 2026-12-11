import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Check, ChevronDown, FolderKanban } from 'lucide-react-native';

import { useTheme } from '../../theme/useTheme';
import { radius } from '../../constants/radius';
import { spacing } from '../../constants/spacing';

import { Project } from '../../data/projects';

interface Props {
  projects: Project[];
  value: string;
  onChange: (projectName: string) => void;
  placeholder?: string;
}

export default function ProjectPicker({
  projects,
  value,
  onChange,
  placeholder = 'Select a project',
}: Props) {
  const { theme } = useTheme();
  const { colors } = theme;

  const [visible, setVisible] = useState(false);

  const selectedProject = projects.find((project) => project.name === value);

  const handleSelect = (projectName: string) => {
    onChange(projectName);
    setVisible(false);
  };

  return (
    <>
      <Pressable
        onPress={() => setVisible(true)}
        style={[styles.field, { backgroundColor: colors.background, borderColor: colors.border }]}
        accessibilityRole="button"
        accessibilityLabel="Choose project"
      >
        {selectedProject ? (
          <View style={[styles.colorMark, { backgroundColor: selectedProject.color }]} />
        ) : (
          <FolderKanban size={18} color={colors.textSecondary} />
        )}

        <Text
          numberOfLines={1}
          style={[
            styles.fieldText,
            { color: selectedProject ? colors.text : colors.textSecondary },
          ]}
        >
          {selectedProject?.name ?? placeholder}
        </Text>

        <ChevronDown size={18} color={colors.textSecondary} />
      </Pressable>

      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.overlay}>
          <Pressable style={styles.backdrop} onPress={() => setVisible(false)} />

          <View style={[styles.sheet, { backgroundColor: colors.surface }]}>
            <View style={styles.handle} />
            <Text style={[styles.title, { color: colors.text }]}>Select project</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Choose which project this task belongs to.
            </Text>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
              {projects.map((project) => {
                const selected = project.name === value;

                return (
                  <Pressable
                    key={project.id}
                    onPress={() => handleSelect(project.name)}
                    style={[
                      styles.option,
                      {
                        backgroundColor: selected ? colors.primaryTint : colors.background,
                        borderColor: selected ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    <View style={[styles.colorMark, { backgroundColor: project.color }]} />
                    <View style={styles.optionContent}>
                      <Text style={[styles.optionName, { color: colors.text }]}>
                        {project.name}
                      </Text>
                      <Text
                        numberOfLines={1}
                        style={[styles.optionDescription, { color: colors.textSecondary }]}
                      >
                        {project.description || 'No description'}
                      </Text>
                    </View>

                    {selected && <Check size={19} color={colors.primary} />}
                  </Pressable>
                );
              })}

              {projects.length === 0 && (
                <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                  No projects available. Crreate a project first.
                </Text>
              )}
            </ScrollView>

            <Pressable
              onPress={() => setVisible(false)}
              style={[styles.closeButton, { backgroundColor: colors.background }]}
            >
              <Text style={[styles.closeText, { color: colors.text }]}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end' },
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0, 0, 0, 0.45)' },
  sheet: {
    maxHeight: '70%',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing['2xl'],
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
  },
  handle: {
    width: 38,
    height: 4,
    borderRadius: radius.full,
    backgroundColor: '#94A3B8',
    alignSelf: 'center',
    marginBottom: spacing.lg,
  },
  title: { fontSize: 19, fontWeight: '700' },
  subtitle: { fontSize: 13, marginTop: spacing.xs, marginBottom: spacing.lg },
  list: { gap: spacing.sm, paddingBottom: spacing.md },
  option: {
    minHeight: 68,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  optionContent: { flex: 1, gap: 4 },
  optionName: { fontSize: 14, fontWeight: '600' },
  optionDescription: { fontSize: 12 },
  colorMark: { width: 12, height: 12, borderRadius: radius.full },
  emptyText: { textAlign: 'center', paddingVertical: spacing.xl, fontSize: 13 },
  closeButton: {
    minHeight: 48,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  closeText: { fontSize: 14, fontWeight: '600' },
  field: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  fieldText: { flex: 1, fontSize: 14 },
});
