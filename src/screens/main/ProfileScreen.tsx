import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CircleHelp, Info, LockKeyhole, LogOut, Settings, UserRoundPen } from 'lucide-react-native';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';

import { Project } from '../../data/projects';
import { Task } from '../../data/tasks';
import { getProductivitySummary } from '../../data/insights';
import { initialProfile } from '../../data/profile';

import { AppText } from '../../components/ui';
import { ProfileHeader } from '../../components/profile/ProfileHeader';
import { ProfileStats } from '../../components/profile/ProfileStats';
import { ProfileSection } from '../../components/profile/ProfileSection';
import { ProfileMenuItem } from '../../components/profile/ProfileMenuItem';

interface Props {
  tasks: Task[];
  projects: Project[];
  onSettingsPress: () => void;
  onEditProfile?: () => void;
  onChangePassword?: () => void;
  onLogout?: () => void;
}

export const ProfileScreen = ({
  tasks,
  projects,
  onSettingsPress,
  onEditProfile,
  onChangePassword,
  onLogout,
}: Props) => {
  const { theme } = useTheme();
  const { colors } = theme;

  const summary = getProductivitySummary(tasks);

  const handleLogout = () => {
    Alert.alert('Log out', 'Are you sure you want to log out of FocusFlow?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: onLogout },
    ]);
  };

  const showComingSoon = (feature: string) => {
    Alert.alert(feature, 'This feature will be available soon.');
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top', 'left', 'right']}
    >
      <View style={styles.header}>
        <View>
          <AppText variant="h2">My profile</AppText>
          <AppText variant="bodySmall" style={{ color: colors.textSecondary }}>
            Manage your account and preferences.
          </AppText>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <ProfileHeader
          profile={initialProfile}
          onEdit={onEditProfile ?? (() => showComingSoon('Edit profile'))}
        />

        <ProfileStats
          completedTasks={summary.completedTasks}
          totalProjects={projects.length}
          completionRate={summary.completionRate}
        />

        <ProfileSection title="Account">
          <ProfileMenuItem
            icon={UserRoundPen}
            title="Edit profile"
            subtitle="Update your personal information"
            onPress={onEditProfile ?? (() => showComingSoon('Edit profile'))}
          />
          <ProfileMenuItem
            icon={LockKeyhole}
            title="Change password"
            subtitle="Update your account password"
            onPress={onChangePassword ?? (() => showComingSoon('Change password'))}
            showDivider={false}
          />
        </ProfileSection>

        <ProfileSection title="Preferences">
          <ProfileMenuItem
            icon={Settings}
            title="Settings"
            subtitle="Appearance and app preferences"
            onPress={onSettingsPress}
            showDivider={false}
          />
        </ProfileSection>

        <ProfileSection title="Support">
          <ProfileMenuItem
            icon={CircleHelp}
            title="Help center"
            subtitle="Get help using FocusFlow"
            onPress={() => showComingSoon('Help center')}
          />
          <ProfileMenuItem
            icon={Info}
            title="About FocusFlow"
            subtitle="App information and version"
            onPress={() => showComingSoon('About FocusFlow')}
            showDivider={false}
          />
        </ProfileSection>

        <ProfileSection title="Account actions">
          <ProfileMenuItem
            icon={LogOut}
            title="Log out"
            onPress={handleLogout}
            danger
            showDivider={false}
          />
        </ProfileSection>

        <View style={styles.footer}>
          <AppText variant="caption" style={{ color: colors.textSecondary }}>
            FocusFlow • Version 1.0.0
          </AppText>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  header: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.sm },
  content: { paddingHorizontal: spacing.xl, paddingBottom: spacing['3xl'], gap: spacing.xl },
  footer: { alignItems: 'center', paddingVertical: spacing.md },
});
