import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Info, ShieldCheck } from 'lucide-react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

import { useTheme } from '../theme/useTheme';
import { spacing } from '../constants/spacing';

import { ProfileStackParamList } from '../navigation/types';

import { AppCard, AppText } from '../components/ui';
import { ProfileSection } from '../components/profile/ProfileSection';
import { ProfileMenuItem } from '../components/profile/ProfileMenuItem';
import { ThemeSelector } from '../components/settings/ThemeSelector';
import { SettingSwitch } from '../components/settings/SettingSwitch';

type SettingsNavigationProp = NativeStackNavigationProp<ProfileStackParamList, 'Settings'>;

export default function SettingsScreen() {
  const { theme } = useTheme();
  const { colors } = theme;

  const navigation = useNavigation<SettingsNavigationProp>();

  const [taskReminders, setTaskReminders] = useState(true);
  const [dailySummary, setDailySummary] = useState(false);
  const [dueDateAlerts, setDueDateAlerts] = useState(true);
  const [defaultReminder, setDefaultReminder] = useState(true);

  const showComingSoon = (feature: string) => {
    Alert.alert(feature, 'This feature will be available soon.');
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top', 'left', 'right']}
    >
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <View style={styles.headerLeft}>
          <Pressable style={[styles.backButton, { backgroundColor: colors.surface }]}>
            <ChevronLeft size={22} color={colors.text} onPress={() => navigation.goBack()} />
          </Pressable>

          <AppText variant="h3">Settings</AppText>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <ProfileSection title="Appearance">
          <View style={styles.appearanceContainer}>
            <AppText variant="label">Theme</AppText>
            <AppText variant="caption" style={{ color: colors.textSecondary }}>
              Choose how FocusFlow looks on our device.
            </AppText>
            <ThemeSelector />
          </View>
        </ProfileSection>

        <ProfileSection title="Notifications">
          <SettingSwitch
            title="Task reminders"
            subtitle="Receive reminders for upccoming tasks."
            value={taskReminders}
            onValueChange={setTaskReminders}
          />
          <SettingSwitch
            title="Due date alerts"
            subtitle="Get notified when a task is approaching its deadline."
            value={dueDateAlerts}
            onValueChange={setDueDateAlerts}
          />
          <SettingSwitch
            title="Daily summary"
            subtitle="Receive a daily productivity summary."
            value={dailySummary}
            onValueChange={setDailySummary}
          />
        </ProfileSection>

        <ProfileSection title="Task preference">
          <SettingSwitch
            title="Default task reminder"
            subtitle="Enable reminders when creating a new task."
            value={defaultReminder}
            onValueChange={setDefaultReminder}
          />
        </ProfileSection>

        <ProfileSection title="Privacy & legal">
          <ProfileMenuItem
            icon={ShieldCheck}
            title="Privacy Policy"
            onPress={() => showComingSoon('Privacy Policy')}
          />

          <ProfileMenuItem
            icon={Info}
            title="Terms of Service"
            onPress={() => showComingSoon('Terms of Service')}
            showDivider={false}
          />
        </ProfileSection>

        <AppCard style={styles.versionCard}>
          <AppText variant="label">FocusFlow</AppText>
          <AppText variant="caption" style={{ color: colors.textSecondary }}>
            Version 1.0.0
          </AppText>
        </AppCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  header: {
    minHeight: 60,
    paddingHorizontal: spacing.xl,
    borderBottomWidth: StyleSheet.hairlineWidth,
    justifyContent: 'center',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { padding: spacing.xl, paddingBottom: spacing['3xl'], gap: spacing.xl },
  appearanceContainer: { paddingVertical: spacing.lg, gap: spacing.sm },
  versionCard: { alignItems: 'center', padding: spacing.lg, gap: spacing.xs },
});
