import { ReactNode, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Edit3,
  Folder,
  MoreHorizontal,
  Trash2,
} from 'lucide-react-native';

import { useTheme } from '../theme/useTheme';
import { spacing } from '../constants/spacing';
import { radius } from '../constants/radius';

import { Task } from '../data/tasks';
import { initialProjects } from '../data/projects';

import EditTaskModal from '../components/tasks/EditTaskModal';

interface TaskDetailsScreenProps {
  task: Task;
  onBack: () => void;
  onUpdate: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

const priorityColors = { high: '#EF4444', medium: '#F59E0B', low: '#0EA5E9' };

const DetailRow = ({
  icon,
  label,
  value,
  colors,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  colors: { text: string; textSecondary: string; surface: string; border: string };
}) => {
  return (
    <View style={[styles.detailRow, { borderBottomColor: colors.border }]}>
      <View style={styles.detailLabel}>
        {icon}
        <Text style={[styles.detailLabelText, { color: colors.textSecondary }]}>{label}</Text>
      </View>

      <Text style={[styles.detailValue, { color: colors.text }]}>{value}</Text>
    </View>
  );
};

export default function TaskDetailsScreen({
  task,
  onBack,
  onUpdate,
  onDelete,
}: TaskDetailsScreenProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  const [showEditModal, setShowEditModal] = useState(false);

  const priorityColor = priorityColors[task.priority];

  const handleDelete = () => {
    Alert.alert('Delete task?', 'This task will be pernamently removed', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => onDelete(task.id) },
    ]);
  };

  const handleToggle = () => {
    onUpdate({
      ...task,
      completed: !task.completed,
      updatedAt: new Date().toISOString(),
    });
  };

  const formatDate = (value?: string) => {
    if (!value) return 'Not set';

    const [year, month, day] = value.split('-').map(Number);

    return new Date(year, month - 1, day).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const formatTimestamp = (value?: string) => {
    if (!value) return 'Not available';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return 'Not available';

    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top', 'left', 'right', 'bottom']}
    >
      {/* Header */}
      <View
        style={[
          styles.header,
          { borderBottomColor: colors.border, backgroundColor: colors.background },
        ]}
      >
        <Pressable onPress={onBack} hitSlop={8} style={styles.headerAction}>
          <ArrowLeft size={22} color={colors.text} />
        </Pressable>

        <Text style={[styles.headerTitle, { color: colors.text }]}>Task details</Text>

        <Pressable onPress={() => setShowEditModal(true)} hitSlop={8} style={styles.headerAction}>
          <Edit3 size={20} color={colors.primary} />
        </Pressable>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Main task */}
        <View style={styles.mainSection}>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: task.completed ? '#22C55E18' : colors.primaryTint },
            ]}
          >
            <View
              style={[
                styles.statusDot,
                { backgroundColor: task.completed ? '#22C55E' : colors.primary },
              ]}
            />

            <Text
              style={[styles.statusText, { color: task.completed ? '#22C55E' : colors.primary }]}
            >
              {task.completed ? 'Completed' : 'In progress'}
            </Text>
          </View>

          <Text
            style={[
              styles.taskTitle,
              { color: colors.text, textDecorationLine: task.completed ? 'line-through' : 'none' },
            ]}
          >
            {task.title}
          </Text>

          <View style={styles.projectRow}>
            <Folder size={15} color={colors.textSecondary} />
            <Text style={[styles.projectText, { color: colors.textSecondary }]}>
              {task.project}
            </Text>
          </View>
        </View>

        {/* Priority */}
        <View
          style={[
            styles.priorityCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View>
            <Text style={[styles.cardLabel, { color: colors.textSecondary }]}>Priority</Text>

            <View style={styles.priorityValue}>
              <View style={[styles.priorityDot, { backgroundColor: priorityColor }]} />
              <Text style={[styles.priorityText, { color: priorityColor }]}>
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </Text>
            </View>
          </View>

          <MoreHorizontal size={20} color={colors.textSecondary} />
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Description</Text>

          <View
            style={[
              styles.descriptionCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.descriptionText, { color: colors.text }]}>
              {task.description?.trim() || 'No description added yet.'}
            </Text>
          </View>
        </View>

        {/* Task information */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Task information</Text>

          <View
            style={[
              styles.informationCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <DetailRow
              icon={<CalendarDays size={17} color={colors.primary} />}
              label="Due date"
              value={formatDate(task.dueDate)}
              colors={colors}
            />

            <DetailRow
              icon={<Clock3 size={17} color={colors.primary} />}
              label="Due time"
              value={task.dueTime}
              colors={colors}
            />

            <DetailRow
              icon={<CalendarDays size={17} color={colors.primary} />}
              label="Created"
              value={formatTimestamp(task.createdAt)}
              colors={colors}
            />

            <DetailRow
              icon={<Clock3 size={17} color={colors.primary} />}
              label="Last updated"
              value={formatTimestamp(task.updatedAt)}
              colors={colors}
            />
          </View>
        </View>
      </ScrollView>

      {/* Bottom actions */}
      <View
        style={[
          styles.footer,
          { backgroundColor: colors.background, borderTopColor: colors.border },
        ]}
      >
        <Pressable onPress={handleDelete} style={[styles.deleteButton, { borderColor: '#EF4444' }]}>
          <Trash2 size={18} color="#EF4444" />
        </Pressable>

        <Pressable
          onPress={handleToggle}
          style={[
            styles.completeButton,
            {
              backgroundColor: task.completed ? colors.surface : colors.primary,
              borderColor: task.completed ? colors.border : colors.primary,
              borderWidth: task.completed ? 1 : 0,
            },
          ]}
        >
          {task.completed ? (
            <Check size={18} color={colors.text} />
          ) : (
            <CheckCircle2 size={18} color="#FFFFFF" />
          )}

          <Text style={[styles.completeText, { color: task.completed ? colors.text : '#FFFFFF' }]}>
            {task.completed ? 'Mark as incomplete' : 'Mark as complete'}
          </Text>
        </Pressable>
      </View>

      <EditTaskModal
        visible={showEditModal}
        task={task}
        projects={initialProjects}
        onClose={() => setShowEditModal(false)}
        onSave={onUpdate}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  header: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerAction: { width: 36, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 16, fontWeight: '700' },
  scrollView: { flex: 1 },
  content: { padding: spacing.xl, paddingBottom: spacing['2xl'], gap: spacing.xl },
  mainSection: { gap: spacing.md },
  statusBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  statusDot: { width: 7, height: 7, borderRadius: radius.full },
  statusText: { fontSize: 11, fontWeight: '600' },
  taskTitle: { fontSize: 25, fontWeight: '700', lineHeight: 33 },
  projectRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  projectText: { fontSize: 13 },
  priorityCard: {
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardLabel: { fontSize: 11, marginBottom: spacing.sm },
  priorityValue: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  priorityDot: { width: 8, height: 8, borderRadius: radius.full },
  priorityText: { fontSize: 14, fontWeight: '700' },
  section: { gap: spacing.md },
  sectionTitle: { fontSize: 16, fontWeight: '700' },
  descriptionCard: { padding: spacing.lg, borderRadius: radius.lg, borderWidth: 1, minHeight: 75 },
  descriptionText: { fontSize: 13, lineHeight: 21 },
  informationCard: { borderRadius: radius.lg, borderWidth: 1, paddingHorizontal: spacing.lg },
  detailRow: {
    minHeight: 55,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  detailLabel: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  detailLabelText: { fontSize: 12 },
  detailValue: { fontSize: 12, fontWeight: '600' },
  footer: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  deleteButton: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completeButton: {
    flex: 1,
    height: 50,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  completeText: { fontSize: 13, fontWeight: '600' },
});
