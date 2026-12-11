import { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { CalendarDays, Clock3, X } from 'lucide-react-native';
import DateTimePicker, { type DateTimePickerEvent } from '@react-native-community/datetimepicker';

import { useTheme } from '../../theme/useTheme';
import { radius } from '../../constants/radius';
import { spacing } from '../../constants/spacing';

import { getTaskCategory, Task, TaskPriority, toDateKey } from '../../data/tasks';
import { Project } from '../../data/projects';

import ProjectPicker from '../common/ProjectPicker';

interface AddTaskModalProps {
  visible: boolean;
  projects: Project[];
  onClose: () => void;
  onSubmit: (task: Task) => void;
}

type PickerMode = 'date' | 'time' | null;

const priorities: TaskPriority[] = ['low', 'medium', 'high'];

const priorityColors: Record<TaskPriority, string> = {
  high: '#EF4444',
  medium: '#F59E0B',
  low: '#0FA5E9',
};

const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

const formatTime = (date: Date) =>
  date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

export default function AddTaskModal({ visible, projects, onClose, onSubmit }: AddTaskModalProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  const [title, setTitle] = useState('');
  const [project, setProject] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [dueDate, setDueDate] = useState(new Date());
  const [pickerMode, setPickerMode] = useState<PickerMode>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (visible) {
      setTitle('');
      setProject('');
      setPriority('medium');
      setDueDate(new Date());
      setPickerMode(null);
      setError('');
    }
  }, [visible]);

  const handlePickerChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (event.type === 'dismissed') {
      setPickerMode(null);
      return;
    }

    if (selectedDate) setDueDate(selectedDate);

    if (event.type === 'set') setPickerMode(null);
  };

  const handleSubmit = () => {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('Please enter a task title.');
      return;
    }

    const now = new Date().toISOString();

    const task: Task = {
      id: `task-${Date.now()}`,
      title: trimmedTitle,
      description: '',
      project: project.trim() || 'Personal',
      dueDate: toDateKey(dueDate),
      dueTime: formatTime(dueDate),
      priority,
      category: getTaskCategory(toDateKey(dueDate)),
      completed: false,
      createdAt: now,
      updatedAt: now,
    };

    onSubmit(task);
    onClose();
  };

  const inputStyle = [
    styles.input,
    { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text },
  ];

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
            <View style={styles.headerText}>
              <Text style={[styles.heading, { color: colors.text }]}>Create task</Text>
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                Add a new task to your workflow
              </Text>
            </View>

            <Pressable
              onPress={onClose}
              style={[styles.closeButton, { backgroundColor: colors.surface }]}
              accessibilityRole="button"
              accessibilityLabel="Close form"
            >
              <X size={20} color={colors.text} />
            </Pressable>
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.form}
          >
            <View style={styles.field}>
              <Text style={[styles.label, { color: colors.text }]}>Task title *</Text>
              <TextInput
                value={title}
                onChangeText={(value) => {
                  setTitle(value);
                  if (value.trim()) setError('');
                }}
                placeholder="What needs to be done?"
                placeholderTextColor={colors.textSecondary}
                style={inputStyle}
                maxLength={120}
              />
              {error ? <Text style={styles.errorText}>{error}</Text> : null}
            </View>

            <View style={styles.field}>
              <Text style={[styles.label, { color: colors.text }]}>Project</Text>
              <ProjectPicker
                projects={projects.filter((project) => project.status !== 'completed')}
                value={project}
                onChange={setProject}
              />
            </View>

            <View style={styles.field}>
              <Text style={[styles.label, { color: colors.text }]}>Due date & time</Text>
              <View style={styles.dateTimeRow}>
                <Pressable
                  onPress={() => setPickerMode('date')}
                  style={[
                    styles.dateTimeButton,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                  ]}
                >
                  <CalendarDays size={17} color={colors.primary} />
                  <Text style={[styles.dateTimeText, { color: colors.text }]}>
                    {formatDate(dueDate)}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => setPickerMode('time')}
                  style={[
                    styles.dateTimeButton,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                  ]}
                >
                  <Clock3 size={17} color={colors.primary} />
                  <Text style={[styles.dateTimeText, { color: colors.text }]}>
                    {formatTime(dueDate)}
                  </Text>
                </Pressable>
              </View>

              {pickerMode && (
                <View style={[styles.pickerContainer, { backgroundColor: colors.surface }]}>
                  <DateTimePicker
                    value={dueDate}
                    mode={pickerMode}
                    display="default"
                    onChange={handlePickerChange}
                    minimumDate={pickerMode === 'date' ? new Date() : undefined}
                  />

                  {pickerMode === 'time' && (
                    <Pressable onPress={() => setPickerMode(null)} style={styles.pickerDone}>
                      <Text style={{ color: colors.primary, fontWeight: '600' }}>Done</Text>
                    </Pressable>
                  )}
                </View>
              )}
            </View>

            <View style={styles.field}>
              <Text style={[styles.label, { color: colors.text }]}>Priority</Text>
              <View style={styles.priorityRow}>
                {priorities.map((item) => {
                  const active = priority === item;
                  const color = priorityColors[item];

                  return (
                    <Pressable
                      key={item}
                      onPress={() => setPriority(item)}
                      style={[
                        styles.priorityOption,
                        {
                          backgroundColor: active ? `${color}18` : colors.surface,
                          borderColor: active ? color : colors.border,
                        },
                      ]}
                    >
                      <View style={[styles.priorityDot, { backgroundColor: color }]} />
                      <Text
                        style={[
                          styles.priorityLabel,
                          { color: active ? color : colors.textSecondary },
                        ]}
                      >
                        {item.charAt(0).toUpperCase() + item.slice(1)}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </ScrollView>

          <View style={[styles.footer, { borderTopColor: colors.border }]}>
            <Pressable
              onPress={onClose}
              style={[styles.cancelButton, { borderColor: colors.border }]}
            >
              <Text style={[styles.cancelText, { color: colors.text }]}>Cancel</Text>
            </Pressable>

            <Pressable
              onPress={handleSubmit}
              style={[styles.submitButton, { backgroundColor: colors.primary }]}
            >
              <Text style={styles.submitText}>Create task</Text>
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
    maxHeight: '92%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 14,
    paddingTop: spacing.xl,
    paddingBottom: spacing['4xl'],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
  },
  headerText: { gap: spacing.xs },
  heading: { fontSize: 21, fontWeight: '700' },
  subtitle: { fontSize: 12 },
  closeButton: {
    width: 38,
    height: 38,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  form: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xl, gap: spacing.lg },
  field: { gap: spacing.sm },
  label: { fontSize: 13, fontWeight: '600' },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    fontSize: 14,
  },
  errorText: { color: '#EF4444', fontSize: 12 },
  dateTimeRow: { flexDirection: 'row', gap: spacing.sm },
  dateTimeButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  dateTimeText: { fontSize: 12, fontWeight: '500' },
  pickerContainer: { borderRadius: radius.md, padding: spacing.sm, alignItems: 'center' },
  pickerDone: { alignSelf: 'flex-end', padding: spacing.sm },
  priorityRow: { flexDirection: 'row', gap: spacing.sm },
  priorityOption: {
    flex: 1,
    minHeight: 42,
    borderWidth: 1,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  priorityDot: { width: 7, height: 7, borderRadius: radius.full },
  priorityLabel: { fontSize: 12, fontWeight: '600' },
  footer: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  cancelButton: {
    flex: 1,
    height: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: { fontSize: 13, fontWeight: '600' },
  submitButton: {
    flex: 1.5,
    height: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
});
