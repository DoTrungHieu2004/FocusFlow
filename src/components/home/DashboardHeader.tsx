import { Pressable, StyleSheet, View } from 'react-native';
import { Bell, ChevronDown } from 'lucide-react-native';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';

import { AppIcon, AppText } from '../ui';

export function DashboardHeader() {
  const { theme } = useTheme();
  const { colors } = theme;

  const hour = new Date().getHours();

  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  const date = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <View style={styles.container}>
      <View style={styles.greeting}>
        <Pressable style={styles.profileRow}>
          <View style={[styles.avatar, { backgroundColor: colors.primaryTint }]}>
            <AppText color={colors.primary} weight="700">
              H
            </AppText>
          </View>

          <View style={styles.userInfo}>
            <View style={styles.nameRow}>
              <AppText variant="bodySmall" color={colors.textSecondary}>
                {greeting},
              </AppText>
              <AppText variant="bodySmall" weight="700">
                Hieu
              </AppText>
              <AppIcon icon={ChevronDown} size={14} color={colors.textSecondary} />
            </View>

            <AppText variant="caption" color={colors.textSecondary}>
              {date}
            </AppText>
          </View>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Notifications"
          style={[
            styles.notification,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <AppIcon icon={Bell} size={21} />
          <View style={[styles.notificationDot, { backgroundColor: colors.error }]} />
        </Pressable>
      </View>

      <View style={styles.titleContainer}>
        <AppText variant="h2">Stay productive.</AppText>
        <AppText variant="bodySmall" color={colors.textSecondary}>
          Make today count, one task at a time.
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xl },
  greeting: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userInfo: { gap: 2 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  notification: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationDot: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  titleContainer: { gap: spacing.xs },
});
