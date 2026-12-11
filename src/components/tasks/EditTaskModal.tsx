import { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { CalendarDays, Clock3, X } from 'lucide-react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';

import { useTheme } from '../../theme/useTheme';
import { radius } from '../../constants/radius';
import { spacing } from '../../constants/spacing';

import { getTaskCategory, Task, TaskPriority, toDateKey } from '../../data/tasks';
import { Project } from '../../data/projects';

import ProjectPicker from '../common/ProjectPicker';

interface EditTaskModalProps {
  visible: boolean;
  task: Task;
  projects: Project[];
  onClose: () => void;
  onSave: (task: Task) => void;
}

type PickerMode = 'date' | 'time' | null;

const priorities: TaskPriority[] = ['low', 'medium', 'high'];

const priorityColors: Record<TaskPriority, string> = {
  high: '#EF4444',
  medium: '#F59E0B',
  low: '#0EA5E9',
};

const parseTaskDate = (task: Task) => {
  const [year, month, day] = task.dueDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  const timeMatch = task.dueTime.match(/(\d+):(\d+)\s*(AM|PM)/i);

  if (timeMatch) {
    let hours = Number(timeMatch[1]) % 12;

    if (timeMatch[3].toUpperCase() === 'PM') {
      hours += 12;
    }

    date.setHours(hours, Number(timeMatch[2]), 0, 0);
  }

  return date;
};

const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

const formatTime = (date: Date) =>
  date.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  });

export default function EditTaskModal({
  visible,
  task,
  projects,
  onClose,
  onSave,
}: EditTaskModalProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description ?? '');
  const [project, setProject] = useState(task.project);
  const [priority, setPriority] = useState<TaskPriority>(task.priority);
  const [dueDate, setDueDate] = useState(() => parseTaskDate(task));
  const [pickerMode, setPickerMode] = useState<PickerMode>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (visible) {
      setTitle(task.title);
      setDescription(task.description ?? '');
      setProject(task.project);
      setPriority(task.priority);
      setDueDate(parseTaskDate(task));
      setPickerMode(null);
      setError('');
    }
  }, [visible, task]);

  const handlePickerChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (event.type === 'dismissed') {
      setPickerMode(null);
      return;
    }

    if (selectedDate) setDueDate(selectedDate);

    if (event.type === 'set') setPickerMode(null);
  };

  const handleSave = () => {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('Please enter a task title.');
      return;
    }

    const dateKey = toDateKey(dueDate);

    onSave({
      ...task,
      title: trimmedTitle,
      description: description.trim(),
      project: project.trim() || 'Personal',
      dueDate: dateKey,
      dueTime: formatTime(dueDate),
      priority,
      category: getTaskCategory(dateKey),
      updatedAt: new Date().toISOString(),
    });

    onClose();
  };

  const inputStyle = [
    styles.input,
    {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      color: colors.text,
    },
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
              <Text style={[styles.heading, { color: colors.text }]}>Edit task</Text>
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                Update your task information
              </Text>
            </View>

            <Pressable onPress={onClose} style={styles.closeButton}>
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
                placeholder="Task title"
                placeholderTextColor={colors.textSecondary}
                style={inputStyle}
                maxLength={120}
              />
              {error ? <Text style={styles.error}>{error}</Text> : null}
            </View>

            <View style={styles.field}>
              <Text style={[styles.label, { color: colors.text }]}>Description</Text>
              <TextInput
                value={description}
                onChangeText={setDescription}
                placeholder="Add more details about this task..."
                placeholderTextColor={colors.textSecondary}
                style={[inputStyle, styles.descriptionInput]}
                multiline
                textAlignVertical="top"
                maxLength={1000}
              />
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
                          styles.priorityText,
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
              onPress={handleSave}
              style={[styles.saveButton, { backgroundColor: colors.primary }]}
            >
              <Text style={styles.saveText}>Save changes</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(15, 23, 42, 0.45)' },
  sheet: {
    minHeight: '100%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: spacing['3xl'],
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
    alignContent: 'center',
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
  descriptionInput: { minHeight: 90, paddingTop: spacing.md },
  error: { color: '#EF4444', fontSize: 12 },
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
  priorityText: { fontSize: 12, fontWeight: '600' },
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
  saveButton: {
    flex: 1.5,
    height: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
});
