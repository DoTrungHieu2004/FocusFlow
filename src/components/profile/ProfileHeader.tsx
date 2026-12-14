import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Camera, UserRound } from 'lucide-react-native';

import { useTheme } from '../../theme/useTheme';
import { spacing } from '../../constants/spacing';

import { UserProfile } from '../../data/profile';

import { AppText } from '../ui';

interface Props {
  profile: UserProfile;
  onEdit: () => void;
}

export const ProfileHeader = ({ profile, onEdit }: Props) => {
  const { theme } = useTheme();
  const { colors } = theme;

  return (
    <View style={styles.container}>
      <View style={styles.avatarContainer}>
        {profile.avatar ? (
          <Image source={{ uri: profile.avatar }} style={styles.avatar} />
        ) : (
          <View
            style={[
              styles.avatar,
              styles.avatarPlaceholder,
              { backgroundColor: colors.primaryTint },
            ]}
          >
            <UserRound size={42} color={colors.primary} />
          </View>
        )}

        <View
          style={[
            styles.cameraButton,
            { backgroundColor: colors.primary, borderColor: colors.background },
          ]}
        >
          <Camera size={14} color="#FFFFFF" />
        </View>
      </View>

      <View style={styles.userInfo}>
        <AppText variant="h2">{profile.displayName}</AppText>
        <AppText variant="bodySmall" style={{ color: colors.textSecondary }}>
          {profile.email}
        </AppText>
        <AppText variant="caption" style={{ color: colors.textSecondary }}>
          Member since{' '}
          {new Date(profile.joinedAt).toLocaleDateString('en-GB', {
            month: 'long',
            year: 'numeric',
          })}
        </AppText>
      </View>

      <Pressable
        onPress={onEdit}
        style={({ pressed }) => [
          styles.editButton,
          { backgroundColor: colors.primaryTint, opacity: pressed ? 0.7 : 1 },
        ]}
      >
        <AppText variant="label" style={{ color: colors.primary }}>
          Edit profile
        </AppText>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: spacing.md, paddingVertical: spacing.lg },
  avatarContainer: { position: 'relative' },
  avatar: { width: 104, height: 104, borderRadius: 52 },
  avatarPlaceholder: { alignItems: 'center', justifyContent: 'center' },
  cameraButton: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userInfo: { alignItems: 'center', gap: spacing.xs },
  editButton: { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderRadius: 10 },
});
