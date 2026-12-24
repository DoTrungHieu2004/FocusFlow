import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CalendarDays, ChevronLeft, ChevronRight, Plus } from 'lucide-react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

import { useTheme } from '../theme/useTheme';

import CalendarTaskCard from '../components/calendar/CalendarTaskCard';
import MonthDatePicker from '../components/calendar/MonthDatePicker';

import { useAppData } from '../contexts/AppDataContext/useAppData';
import { RootStackParamList } from '../navigation/types';
import {
  addDays,
  CalendarDay,
  CalendarViewMode,
  formatMonthYear,
  formatSelectedDate,
  getDateKey,
  getMonthDays,
  getWeekDays,
  parseDate,
} from '../utils/calendar.utils';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Calendar'>;

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CalendarScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useTheme();
  const { colors } = theme;

  const { tasks } = useAppData();

  const today = new Date();

  const [selectedDate, setSelectedDate] = useState(today);
  const [currentDate, setCurrentDate] = useState(today);
  const [viewMode, setViewMode] = useState<CalendarViewMode>('month');
  const [isDatePickerVisible, setDatePickerVisible] = useState(false);

  const taskDates = useMemo(() => {
    const result = new Set<string>();

    tasks.forEach((task) => {
      const date = parseDate(task.dueDate);
      if (date) result.add(getDateKey(date));
      return result;
    });

    return result;
  }, [tasks]);

  const calendarDays = useMemo<CalendarDay[]>(() => {
    return viewMode === 'month'
      ? getMonthDays(currentDate, selectedDate)
      : getWeekDays(selectedDate);
  }, [currentDate, selectedDate, viewMode]);

  const selectedTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        const date = parseDate(task.dueDate);
        return date && getDateKey(date) === getDateKey(selectedDate);
      })
      .sort((a, b) => a.dueDate.localeCompare(b.dueTime));
  }, [tasks, selectedDate]);

  const completedCount = selectedTasks.filter((task) => task.completed).length;

  const weekDays = useMemo(() => getWeekDays(selectedDate), [selectedDate]);

  const monthPickerDays = useMemo(
    () => getMonthDays(currentDate, selectedDate),
    [currentDate, selectedDate],
  );

  const handleSelectDate = (date: Date) => {
    setSelectedDate(date);
    setCurrentDate(date);
    setDatePickerVisible(false);
  };

  const handleChangeWeek = (amount: number) => {
    const nextDate = addDays(selectedDate, amount * 7);

    setSelectedDate(nextDate);
    setCurrentDate(nextDate);
  };

  const handleToday = () => {
    const now = new Date();

    setSelectedDate(now);
    setCurrentDate(now);
    setDatePickerVisible(false);
  };

  const handleOpenTask = (taskId: string) => {
    navigation.navigate('TaskDetails', { taskId });
  };

  const handleOpenDatePicker = () => {
    setDatePickerVisible(true);
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top']}>
      {/* Header */}
      <View
        style={[
          styles.topBar,
          {
            backgroundColor: colors.background,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <Pressable
          onPress={() => navigation.goBack()}
          style={[styles.backButton, { backgroundColor: colors.surface }]}
        >
          <ChevronLeft size={22} color={colors.text} />
        </Pressable>

        <View style={styles.topBarTitle}>
          <Text style={[styles.topBarHeading, { color: colors.text }]}>Calendar</Text>
          <Text style={[styles.topBarSubtitle, { color: colors.textSecondary }]}>
            Plan your schedule
          </Text>
        </View>

        <Pressable onPress={handleToday} style={styles.todayButton}>
          <Text style={{ color: colors.primary, fontWeight: '700' }}>Today</Text>
        </Pressable>
      </View>

      {/* Quick date selector */}
      <View style={styles.dateSelector}>
        <View style={styles.dateSelectorHeader}>
          <Pressable onPress={handleOpenDatePicker} style={styles.monthPickerTrigger}>
            <Text style={[styles.monthTitle, { color: colors.text }]}>
              {formatMonthYear(selectedDate)}
            </Text>
            <ChevronRight size={17} color={colors.textSecondary} />
          </Pressable>

          <View style={styles.weekActions}>
            <Pressable onPress={() => handleChangeWeek(-1)}>
              <ChevronLeft size={20} color={colors.text} />
            </Pressable>

            <Pressable onPress={() => handleChangeWeek(1)}>
              <ChevronRight size={20} color={colors.text} />
            </Pressable>
          </View>
        </View>

        <View style={styles.weekStrip}>
          {weekDays.map((day) => {
            const active = day.isSelected;
            const hasTasks = taskDates.has(day.dateKey);

            return (
              <Pressable
                key={day.dateKey}
                onPress={() => handleSelectDate(day.date)}
                style={styles.weekDay}
              >
                <Text style={[styles.weekDayLabel, { color: colors.textSecondary }]}>
                  {day.date.toLocaleDateString('en-GB', { weekday: 'short' })}
                </Text>

                <View
                  style={[
                    styles.weekDayNumber,
                    active && { backgroundColor: colors.primary },
                    day.isToday &&
                      !active && {
                        borderWidth: 1,
                        borderColor: colors.primary,
                      },
                  ]}
                >
                  <Text
                    style={{
                      color: active ? '#FFFFFF' : colors.text,
                      fontWeight: active ? '700' : '500',
                    }}
                  >
                    {day.date.getDate()}
                  </Text>
                </View>

                <View style={styles.weekIndicator}>
                  {hasTasks && (
                    <View
                      style={[
                        styles.taskIndicator,
                        {
                          backgroundColor: active ? colors.primary : colors.primary,
                        },
                      ]}
                    />
                  )}
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Agenda list */}
      <View style={styles.agendaHeader}>
        <View>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Agenda</Text>

          <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
            {formatSelectedDate(selectedDate)}
          </Text>
        </View>

        <Text style={{ color: colors.primary, fontWeight: '700' }}>
          {selectedTasks.length} tasks
        </Text>
      </View>

      <FlatList
        data={selectedTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          // Dùng lại giao diện CalendarTaskCard hiện tại
          <CalendarTaskCard task={item} onPress={() => handleOpenTask(item.id)} />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <CalendarDays size={28} color={colors.primary} />

            <Text style={[styles.emptyTitle, { color: colors.text }]}>No tasks scheduled</Text>

            <Text style={{ color: colors.textSecondary }}>
              Enjoy your free time or add a task for this day.
            </Text>
          </View>
        }
        contentContainerStyle={styles.agendaList}
        showsVerticalScrollIndicator={false}
      />

      {/* Quick add */}
      <Pressable
        onPress={() =>
          navigation.navigate('MainTabs', {
            screen: 'TasksTab',
            params: { screen: 'TasksList' },
          })
        }
        style={[
          styles.floatingButton,
          { backgroundColor: colors.primary, shadowColor: colors.primary },
        ]}
      >
        <Plus size={23} color="#FFFFFF" />
      </Pressable>

      <MonthDatePicker
        visible={isDatePickerVisible}
        selectedDate={selectedDate}
        taskDates={taskDates}
        onClose={() => setDatePickerVisible(false)}
        onSelectDate={handleSelectDate}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 110 },
  topBar: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topBarTitle: { flex: 1 },
  topBarHeading: { fontSize: 18, fontWeight: '800' },
  topBarSubtitle: { fontSize: 11, marginTop: 2 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 26,
  },
  todayButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 14,
  },
  arrowButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateSelector: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 18 },
  dateSelectorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  monthPickerTrigger: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  monthTitle: { fontSize: 14, fontWeight: '700' },
  weekActions: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  weekStrip: { flexDirection: 'row', justifyContent: 'space-between' },
  weekDay: { flex: 1, alignItems: 'center', gap: 7 },
  weekDayLabel: { fontSize: 11, fontWeight: '600' },
  weekDayNumber: {
    width: 38,
    height: 38,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekIndicator: { height: 5, justifyContent: 'center', alignItems: 'center' },
  agendaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  agendaList: {
    paddingHorizontal: 20,
    paddingBottom: 100,
    flexGrow: 1,
  },
  dayNumber: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayText: { fontSize: 13, fontWeight: '500' },
  taskIndicator: { width: 5, height: 5, borderRadius: 3 },
  sectionTitle: { fontSize: 20, fontWeight: '700' },
  emptyState: { alignItems: 'center', borderWidth: 1, borderRadius: 18, padding: 25 },
  emptyIcon: {
    width: 52,
    height: 52,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },
  emptyTitle: { fontSize: 15, fontWeight: '700' },
  floatingButton: {
    position: 'absolute',
    right: 22,
    bottom: 24,
    width: 54,
    height: 54,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
});
