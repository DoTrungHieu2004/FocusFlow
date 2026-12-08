import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { X } from 'lucide-react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

import { useTheme } from '../../theme/useTheme';
import { radius } from '../../constants/radius';
import { spacing } from '../../constants/spacing';

import { Project } from '../../data/projects';

interface Props {
  visible: boolean;
  onClose: () => void;
  onSubmit: (project: Project) => void;
}

const projectColors = ['#6366F1', '#0EA5E9', '#22C55E', '#F59E0B', '#EC4899', '#8B5CF6'];

export default function AddProjectModal({ visible, onClose, onSubmit }: Props) {
  const { theme } = useTheme();
  const { colors } = theme;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedColor, setSelectedColor] = useState(projectColors[0]);
  const [dueDate, setDueDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [error, setError] = useState('');

  const resetForm = () => {
    setName('');
    setDescription('');
    setSelectedColor(projectColors[0]);
    setDueDate(new Date());
    setShowDatePicker(false);
    setError('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      setError('Project name is required.');
      return;
    }

    const now = new Date().toISOString();
    const dateKey = [
      dueDate.getFullYear(),
      String(dueDate.getMonth() + 1).padStart(2, '0'),
      String(dueDate.getDate()).padStart(2, '0'),
    ].join('-');

    const project: Project = {
      id: `project-${Date.now()}`,
      name: trimmedName,
      description: description.trim(),
      color: selectedColor,
      status: 'active',
      completedTasks: 0,
      totalTasks: 0,
      dueDate: dateKey,
      createdAt: now,
      updatedAt: now,
    };

    onSubmit(project);
    resetForm();
    onClose();
  };

  const inputStyle = [
    styles.input,
    {
      color: colors.text,
      backgroundColor: colors.background,
      borderColor: colors.border,
    },
  ];

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={handleClose}>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Pressable style={styles.backdrop} onPress={handleClose} />

        <View style={[styles.sheet, { backgroundColor: colors.surface }]}>
          <View style={styles.handle} />

          <View style={styles.header}>
            <View>
              <Text style={[styles.title, { color: colors.text }]}>New project</Text>
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                Organize your work into a new project.
              </Text>
            </View>

            <Pressable
              onPress={handleClose}
              accessibilityRole="button"
              accessibilityLabel="Close form"
            >
              <X size={20} color={colors.text} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.form}
          >
            <Text style={[styles.label, { color: colors.text }]}>Project name *</Text>
            <TextInput
              value={name}
              onChangeText={(value) => {
                setName(value);
                setError('');
              }}
              placeholder="e.g. Website Redesign"
              placeholderTextColor={colors.textSecondary}
              style={inputStyle}
              maxLength={60}
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Text style={[styles.label, { color: colors.text }]}>Description</Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="What is this project about?"
              placeholderTextColor={colors.textSecondary}
              style={[inputStyle, styles.textArea]}
              multiline
              textAlignVertical="top"
              maxLength={240}
            />

            <Text style={[styles.label, { color: colors.text }]}>Project color</Text>
            <View style={styles.colorList}>
              {projectColors.map((color) => {
                const selected = selectedColor === color;

                return (
                  <Pressable
                    key={color}
                    onPress={() => setSelectedColor(color)}
                    style={[
                      styles.colorOption,
                      {
                        backgroundColor: color,
                        borderColor: selected ? colors.text : 'transparent',
                      },
                    ]}
                  />
                );
              })}
            </View>

            <Text style={[styles.label, { color: colors.text }]}>Due date</Text>
            <Pressable
              onPress={() => setShowDatePicker(true)}
              style={[
                styles.dateButton,
                { backgroundColor: colors.background, borderColor: colors.border },
              ]}
            >
              <Text style={{ color: colors.text }}>
                {dueDate.toLocaleDateString('en-GB', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </Text>
            </Pressable>

            {showDatePicker && (
              <DateTimePicker
                value={dueDate}
                mode="date"
                minimumDate={new Date()}
                onChange={(_, date) => {
                  setShowDatePicker(Platform.OS === 'ios');
                  if (date) setDueDate(date);
                }}
              />
            )}
          </ScrollView>

          <View style={styles.actions}>
            <Pressable
              onPress={handleClose}
              style={[styles.actionButton, styles.cancelButton, { borderColor: colors.border }]}
            >
              <Text style={[styles.actionText, { color: colors.text }]}>Cancel</Text>
            </Pressable>

            <Pressable
              onPress={handleSubmit}
              style={[styles.actionButton, { backgroundColor: colors.primary }]}
            >
              <Text style={[styles.actionText, { color: '#FFFFFF' }]}>Create project</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end' },
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0, 0, 0, 0.45)' },
  sheet: {
    maxHeight: '90%',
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  title: { fontSize: 20, fontWeight: '700' },
  subtitle: { fontSize: 13, marginTop: spacing.xs },
  close: { fontSize: 20, paddingHorizontal: spacing.xs },
  form: { gap: spacing.sm, paddingBottom: spacing.lg },
  label: { fontSize: 13, fontWeight: '600', marginTop: spacing.sm },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    fontSize: 14,
  },
  textArea: { minHeight: 88, paddingTop: spacing.md },
  error: { color: '#EF4444', fontSize: 12 },
  colorList: { flexDirection: 'row', gap: spacing.md, paddingVertical: spacing.sm },
  colorOption: { width: 32, height: 32, borderRadius: radius.full, borderWidth: 3 },
  dateButton: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  actions: { flexDirection: 'row', gap: spacing.md, paddingTop: spacing.md },
  actionButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButton: { borderWidth: 1 },
  actionText: { fontSize: 14, fontWeight: '600' },
});
