import { useEffect, useState } from 'react';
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
import DateTimePicker from '@react-native-community/datetimepicker';

import { useTheme } from '../../theme/useTheme';
import { radius } from '../../constants/radius';
import { spacing } from '../../constants/spacing';

import { Project } from '../../data/projects';

interface Props {
  visible: boolean;
  project: Project;
  onClose: () => void;
  onSave: (project: Project) => void;
}

const projectColors = ['#6366F1', '#0EA5E9', '#22C55E', '#F59E0B', '#EC4899', '#8B5CF6'];

const parseDate = (value: string) => {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
};

export default function EditProjectModal({ visible, project, onClose, onSave }: Props) {
  const { theme } = useTheme();
  const { colors } = theme;

  const [name, setName] = useState(project.name);
  const [description, setDescription] = useState(project.description);
  const [selectedColor, setSelectedColor] = useState(project.color);
  const [dueDate, setDueDate] = useState(parseDate(project.dueDate));
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!visible) return;

    setName(project.name);
    setDescription(project.description);
    setSelectedColor(project.color);
    setDueDate(parseDate(project.dueDate));
    setShowDatePicker(false);
    setError('');
  }, [visible, project]);

  const handleSave = () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      setError('Project name is required');
      return;
    }

    const dateKey = [
      dueDate.getFullYear(),
      String(dueDate.getMonth() + 1).padStart(2, '0'),
      String(dueDate.getDate()).padStart(2, '0'),
    ].join('-');

    onSave({
      ...project,
      name: trimmedName,
      description: description.trim(),
      color: selectedColor,
      dueDate: dateKey,
      updatedAt: new Date().toISOString(),
    });

    onClose();
  };

  const inputStyle = [
    styles.input,
    { color: colors.text, backgroundColor: colors.background, borderColor: colors.border },
  ];

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Pressable style={styles.backdrop} onPress={onClose} />

        <View style={[styles.sheet, { backgroundColor: colors.surface }]}>
          <View style={styles.handle} />

          <Text style={[styles.title, { color: colors.text }]}>Edit project</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Update your project information.
          </Text>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.form}
          >
            <Text style={[styles.label, { color: colors.text }]}>Project name *</Text>
            <TextInput
              value={name}
              onChangeText={(value) => {
                setName(value);
                setError('');
              }}
              placeholder="Project name"
              placeholderTextColor={colors.textSecondary}
              style={inputStyle}
              maxLength={60}
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Text style={[styles.label, { color: colors.text }]}>Description</Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Project description"
              placeholderTextColor={colors.textSecondary}
              style={[inputStyle, styles.textArea]}
              multiline
              textAlignVertical="top"
              maxLength={240}
            />

            <Text style={[styles.label, { color: colors.text }]}>Project color</Text>
            <View style={styles.colorList}>
              {projectColors.map((color) => (
                <Pressable
                  key={color}
                  onPress={() => setSelectedColor(color)}
                  style={[
                    styles.colorOption,
                    {
                      backgroundColor: color,
                      borderColor: selectedColor === color ? colors.text : 'transparent',
                    },
                  ]}
                />
              ))}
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
              <Text style={{ color: colors.textSecondary }}>Change</Text>
            </Pressable>
            {showDatePicker && (
              <DateTimePicker
                value={dueDate}
                mode="date"
                onChange={(_, date) => {
                  setShowDatePicker(Platform.OS === 'ios');
                  if (date) setDueDate(date);
                }}
              />
            )}
          </ScrollView>

          <View style={styles.actions}>
            <Pressable
              onPress={onClose}
              style={[styles.actionButton, styles.cancelButton, { borderColor: colors.border }]}
            >
              <Text style={[styles.actionText, { color: colors.text }]}>Cancel</Text>
            </Pressable>

            <Pressable
              onPress={handleSave}
              style={[styles.actionButton, { backgroundColor: colors.primary }]}
            >
              <Text style={[styles.actionText, { color: '#FFFFFF' }]}>Save changes</Text>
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
  title: { fontSize: 20, fontWeight: '700' },
  subtitle: { fontSize: 13, marginTop: spacing.xs, marginBottom: spacing.md },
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
  actionText: { fontSize: 14, fontWeight: '500' },
});
