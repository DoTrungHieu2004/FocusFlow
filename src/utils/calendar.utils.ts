export type CalendarViewMode = 'month' | 'week';

export interface CalendarDay {
  date: Date;
  dateKey: string;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
}

export const getDateKey = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

export const parseDate = (value?: string): Date | null => {
  if (!value) return null;

  // Support the YYYY-MM-DD and ISO datetime format.
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);

  if (match) {
    const [, year, month, day] = match;
    return new Date(Number(year), Number(month) - 1, Number(day));
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
};

export const isSameDay = (first: Date, second: Date) => getDateKey(first) === getDateKey(second);

export const addDays = (date: Date, amount: number) => {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
};

export const addMonths = (date: Date, amount: number) => {
  const result = new Date(date.getFullYear(), date.getMonth() + amount, 1);
  return result;
};

export const getMonthDays = (currentDate: Date, selectedDate: Date): CalendarDay[] => {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1);

  // Sunday = 0, Monday = 1, ..., Saturday = 6
  const startOffset = firstDay.getDay();

  const gridStart = new Date(year, month, 1 - startOffset);

  const today = new Date();

  return Array.from({ length: 42 }, (_, index) => {
    const date = addDays(gridStart, index);

    return {
      date,
      dateKey: getDateKey(date),
      isCurrentMonth: date.getMonth() === month,
      isToday: isSameDay(date, today),
      isSelected: isSameDay(date, selectedDate),
    };
  });
};

export const getWeekDays = (selectedDate: Date): CalendarDay[] => {
  const start = new Date(selectedDate);

  start.setDate(start.getDate() - start.getDay());

  const today = new Date();

  return Array.from({ length: 7 }, (_, index) => {
    const date = addDays(start, index);

    return {
      date,
      dateKey: getDateKey(date),
      isCurrentMonth: date.getMonth() === selectedDate.getMonth(),
      isToday: isSameDay(date, today),
      isSelected: isSameDay(date, selectedDate),
    };
  });
};

export const formatMonthYear = (date: Date) =>
  date.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

export const formatSelectedDate = (date: Date) =>
  date.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
