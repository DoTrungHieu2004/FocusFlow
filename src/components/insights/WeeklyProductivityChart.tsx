import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Line, Rect, Text as SvgText } from 'react-native-svg';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';

import { WeeklyProductivityItem } from '../../data/insights';

import { AppCard, AppText } from '../ui';

interface Props {
  data: WeeklyProductivityItem[];
}

const CHART_WIDTH = 320;
const CHART_HEIGHT = 180;
const CHART_TOP = 18;
const CHART_BOTTOM = 135;
const BAR_WIDTH = 32;

export const WeeklyProductivityChart = ({ data }: Props) => {
  const { theme } = useTheme();
  const { colors } = theme;

  const maxValue = Math.max(...data.map((item) => item.completed), 1);
  const chartHeight = CHART_BOTTOM - CHART_TOP;
  const slotWidth = CHART_WIDTH / 7;

  return (
    <AppCard style={styles.card}>
      <View style={styles.heading}>
        <AppText variant="label">Weekly productivity</AppText>
        <AppText variant="caption" style={{ color: colors.textSecondary }}>
          Tasks completed per day
        </AppText>
      </View>

      <Svg width="100%" height={CHART_HEIGHT} viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}>
        <Line
          x1={0}
          y1={CHART_BOTTOM}
          x2={CHART_WIDTH}
          y2={CHART_BOTTOM}
          stroke={colors.border}
          strokeWidth={1}
        />

        {data.map((item, index) => {
          const barHeight = (item.completed / maxValue) * chartHeight;
          const x = index * slotWidth + (slotWidth - BAR_WIDTH) / 2;
          const y = CHART_BOTTOM - barHeight;

          return (
            <React.Fragment key={item.date}>
              <Rect
                x={x}
                y={CHART_TOP}
                width={BAR_WIDTH}
                height={chartHeight}
                rx={6}
                fill={colors.border}
                opacity={0.25}
              />

              {item.completed > 0 && (
                <Rect
                  x={x}
                  y={y}
                  width={BAR_WIDTH}
                  height={Math.max(barHeight, 4)}
                  rx={6}
                  fill={colors.primary}
                />
              )}

              <SvgText
                x={x + BAR_WIDTH / 2}
                y={CHART_HEIGHT - 9}
                fontSize={10}
                fill={colors.textSecondary}
                textAnchor="middle"
              >
                {item.label}
              </SvgText>
            </React.Fragment>
          );
        })}
      </Svg>

      <View style={styles.footer}>
        <View style={[styles.legendDot, { backgroundColor: colors.primary }]} />
        <AppText variant="caption" style={{ color: colors.textSecondary }}>
          Completed tasks
        </AppText>
      </View>
    </AppCard>
  );
};

const styles = StyleSheet.create({
  card: { padding: spacing.lg, gap: spacing.md },
  heading: { gap: spacing.xs },
  footer: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
});
