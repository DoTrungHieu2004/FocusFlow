import { useEffect, useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../../theme/useTheme';

import {
  addMonths,
  CalendarDay,
  formatMonthYear,
  getDateKey,
  getMonthDays,
  isSameDay,
} from '../../utils/calendar.utils';
import { ChevronLeft, ChevronRight, X } from 'lucide-react-native';

interface MonthDatePickerProps {
  visible: boolean;
  selectedDate: Date;
  taskDates: Set<string>;
  onClose: () => void;
  onSelectDate: (date: Date) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function MonthDatePicker({
  visible,
  selectedDate,
  taskDates,
  onClose,
  onSelectDate,
}: MonthDatePickerProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  const [currentDate, setCurrentDate] = useState(selectedDate);

  useEffect(() => {
    if (visible) setCurrentDate(selectedDate);
  }, [visible, selectedDate]);

  const calendarDays = useMemo(
    () => getMonthDays(currentDate, selectedDate),
    [currentDate, selectedDate],
  );

  const weeks = useMemo(
    () => Array.from({ length: 6 }, (_, index) => calendarDays.slice(index * 7, index * 7 + 7)),
    [calendarDays],
  );

  const handleChangeMonth = (amount: number) => {
    setCurrentDate((previous) => addMonths(previous, amount));
  };

  const handleSelectDate = (day: CalendarDay) => {
    onSelectDate(day.date);
  };

  const handleToday = () => {
    onSelectDate(new Date());
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close date picker"
        />

        <View
          style={[styles.modal, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={[styles.title, { color: colors.text }]}>Select a date</Text>
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                Choose a day from the calendar
              </Text>
            </View>

            <Pressable
              onPress={onClose}
              style={[styles.closeButton, { backgroundColor: colors.background }]}
              accessibilityRole="button"
              accessibilityLabel="close"
            >
              <X size={19} color={colors.textSecondary} />
            </Pressable>
          </View>

          {/* Month navigation */}
          <View style={styles.monthNavigation}>
            <Text style={[styles.monthTitle, { color: colors.text }]}>
              {formatMonthYear(currentDate)}
            </Text>

            <View style={styles.monthActions}>
              <Pressable
                onPress={() => handleChangeMonth(-1)}
                style={[styles.arrowButton, { backgroundColor: colors.background }]}
                accessibilityLabel="Previous month"
              >
                <ChevronLeft size={20} color={colors.text} />
              </Pressable>
              <Pressable
                onPress={() => handleChangeMonth(1)}
                style={[styles.arrowButton, { backgroundColor: colors.background }]}
                accessibilityLabel="Next month"
              >
                <ChevronRight size={20} color={colors.text} />
              </Pressable>
            </View>
          </View>

          {/* Weekdays */}
          <View style={styles.weekdayRow}>
            {WEEKDAYS.map((day) => (
              <View key={day} style={styles.weekdayCell}>
                <Text style={[styles.weekdayText, { color: '#FFFFFF' }]}>{day}</Text>
              </View>
            ))}
          </View>

          {/* Calendar grid */}
          <View style={styles.calendarGrid}>
            {weeks.map((week, weekIndex) => (
              <View key={`week-${weekIndex}`} style={styles.weekRow}>
                {week.map((day) => (
                  <Pressable
                    key={day.dateKey}
                    style={styles.dayCell}
                    onPress={() => onSelectDate(day.date)}
                  >
                    {/* Giữ phần nội dung hiển thị ngày hiện tại của bạn ở đây */}
                    <View
                      style={[
                        styles.dayContent,
                        day.isSelected && {
                          backgroundColor: colors.primary,
                          borderColor: colors.primary,
                        },
                        day.isToday &&
                          !day.isSelected && {
                            borderColor: colors.primary,
                            backgroundColor: colors.primaryTint,
                          },
                      ]}
                    >
                      <Text
                        style={[
                          styles.dayText,
                          { color: colors.text },
                          day.isSelected && { color: '#FFFFFF', fontWeight: '700' },
                          !day.isCurrentMonth && { color: colors.textSecondary },
                        ]}
                      >
                        {day.date.getDate()}
                      </Text>
                    </View>

                    {taskDates.has(day.dateKey) && (
                      <View style={[styles.taskDot, { backgroundColor: colors.success }]} />
                    )}
                  </Pressable>
                ))}
              </View>
            ))}
          </View>

          {/* Legend */}
          <View style={[styles.legend, { borderTopColor: colors.border }]}>
            <View style={styles.legendItem}>
              <View style={[styles.taskIndicator, { backgroundColor: colors.primary }]} />
              <Text style={[styles.legendText, { color: colors.textSecondary }]}>Has tasks</Text>
            </View>

            <View style={styles.legendItem}>
              <View style={[styles.todayIndicator, { borderColor: colors.primary }]} />
              <Text style={[styles.legendText, { color: colors.textSecondary }]}>Today</Text>
            </View>
          </View>

          {/* Today button */}
          <Pressable
            onPress={handleToday}
            style={[styles.todayButton, { backgroundColor: colors.primaryTint }]}
          >
            <Text style={[styles.todayButtonText, { color: colors.primary }]}>Jump to today</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  modal: { borderWidth: 1, borderRadius: 24, padding: 18 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },
  title: { fontSize: 19, fontWeight: '900' },
  subtitle: { fontSize: 11, marginTop: 4 },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  monthTitle: { fontSize: 14, fontWeight: '700' },
  monthActions: { flexDirection: 'row', gap: 8 },
  arrowButton: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekdayRow: { flexDirection: 'row', width: '100%', marginBottom: 10 },
  weekdayCell: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 8 },
  weekdayText: { fontSize: 12, fontWeight: '600' },
  calendarGrid: { width: '100%' },
  weekRow: { flexDirection: 'row', width: '100%' },
  dayCell: {
    flex: 1,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  dayContent: {
    width: 38,
    height: 38,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  dayText: { fontSize: 14, fontWeight: '500' },
  indicatorContainer: { height: 5, justifyContent: 'center' },
  taskDot: {
    position: 'absolute',
    bottom: 3,
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  taskIndicator: { width: 5, height: 5, borderRadius: 3 },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 14,
    marginTop: 10,
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  legendText: { fontSize: 11 },
  todayIndicator: { width: 11, height: 11, borderWidth: 1, borderRadius: 4 },
  todayButton: { alignItems: 'center', paddingVertical: 13, borderRadius: 12, marginTop: 20 },
  todayButtonText: { fontSize: 13, fontWeight: '700' },
});
