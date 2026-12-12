import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Text as SvgText } from 'react-native-svg';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';

import { PriorityDistributionItem } from '../../data/insights';

import { AppCard, AppText } from '../ui';

interface Props {
  data: PriorityDistributionItem[];
}

const SIZE = 150;
const CENTER = SIZE / 2;
const RADIUS = 52;
const STROKE_WIDTH = 18;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export const TaskDistributionChart = ({ data }: Props) => {
  const { theme } = useTheme();
  const { colors } = theme;

  const total = data.reduce((sum, item) => sum + item.count, 0);

  let accumulated = 0;

  return (
    <AppCard style={styles.card}>
      <View style={styles.heading}>
        <AppText variant="label">Task distribution</AppText>
        <AppText variant="caption" style={{ color: colors.textSecondary }}>
          Tasks by priority
        </AppText>
      </View>

      <View style={styles.content}>
        <View style={styles.chartContainer}>
          <Svg width={SIZE} height={SIZE}>
            <Circle
              cx={CENTER}
              cy={CENTER}
              r={RADIUS}
              stroke={colors.border}
              strokeWidth={STROKE_WIDTH}
              fill="none"
            />

            {total > 0 &&
              data.map((item) => {
                const percentage = item.count / total;
                const segmentLength = percentage * CIRCUMFERENCE;
                const offset = accumulated;

                accumulated += segmentLength;

                return (
                  <Circle
                    key={item.priority}
                    cx={CENTER}
                    cy={CENTER}
                    r={RADIUS}
                    stroke={item.color}
                    strokeWidth={STROKE_WIDTH}
                    strokeDasharray={`${segmentLength} ${CIRCUMFERENCE - segmentLength}`}
                    strokeDashoffset={-offset}
                    strokeLinecap="butt"
                    fill="none"
                    rotation={-90}
                    origin={`${CENTER}, ${CENTER}`}
                  />
                );
              })}

            <SvgText
              x={CENTER}
              y={CENTER - 2}
              fontSize={25}
              fontWeight="bold"
              fill={colors.text}
              textAnchor="middle"
            >
              {total}
            </SvgText>

            <SvgText
              x={CENTER}
              y={CENTER + 17}
              fontSize={10}
              fill={colors.textSecondary}
              textAnchor="middle"
            >
              Total tasks
            </SvgText>
          </Svg>
        </View>

        <View style={styles.legend}>
          {data.map((item) => {
            const percentage = total > 0 ? Math.round((item.count / total) * 100) : 0;

            return (
              <View style={styles.legendItem} key={item.priority}>
                <View style={styles.legendLabel}>
                  <View style={[styles.legendDot, { backgroundColor: item.color }]} />
                  <AppText variant="bodySmall">{item.label}</AppText>
                </View>

                <AppText variant="label">
                  {item.count} ({percentage}%)
                </AppText>
              </View>
            );
          })}
        </View>
      </View>

      {total === 0 && (
        <AppText variant="caption" style={{ color: colors.textSecondary, textAlign: 'center' }}>
          No tasks available yet
        </AppText>
      )}
    </AppCard>
  );
};

const styles = StyleSheet.create({
  card: { padding: spacing.lg, gap: spacing.lg },
  heading: { gap: spacing.xs },
  content: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  chartContainer: { alignItems: 'center', justifyContent: 'center' },
  legend: { flex: 1, gap: spacing.md },
  legendItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.xs,
  },
  legendLabel: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  legendDot: { width: 9, height: 9, borderRadius: 5 },
});
