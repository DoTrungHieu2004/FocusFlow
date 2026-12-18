import { ComponentType, useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChartNoAxesCombined, CheckSquare, Folder, House, UserRound } from 'lucide-react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

import { useTheme } from '../theme/useTheme';

const TAB_ITEMS = {
  HomeTab: { label: 'Home', icon: House },
  TasksTab: { label: 'Tasks', icon: CheckSquare },
  ProjectsTab: { label: 'Projects', icon: Folder },
  InsightsTab: { label: 'Insights', icon: ChartNoAxesCombined },
  ProfileTab: { label: 'Profile', icon: UserRound },
} as const;

export default function TabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const { theme } = useTheme();
  const { colors } = theme;
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, 10), backgroundColor: 'transparent' },
      ]}
      pointerEvents="box-none"
    >
      <View style={[styles.dock, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const item = TAB_ITEMS[route.name as keyof typeof TAB_ITEMS];

          if (!item) return null;

          const Icon = item.icon;
          const color = focused ? colors.primary : colors.textSecondary;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          const onLongPress = () => {
            navigation.emit({ type: 'tabLongPress', target: route.key });
          };

          return (
            <TabItem
              key={route.key}
              label={item.label}
              Icon={Icon}
              focused={focused}
              color={color}
              activeBackground={colors.primaryTint}
              onPress={onPress}
              onLongPress={onLongPress}
              accessibilityLabel={descriptors[route.key].options.tabBarAccessibilityLabel}
            />
          );
        })}
      </View>
    </View>
  );
}

interface TabItemProps {
  label: string;
  Icon: ComponentType<{ size?: number; color?: string }>;
  focused: boolean;
  color: string;
  activeBackground: string;
  onPress: () => void;
  onLongPress: () => void;
  accessibilityLabel?: string;
}

function TabItem({
  label,
  Icon,
  focused,
  color,
  activeBackground,
  onPress,
  onLongPress,
  accessibilityLabel,
}: TabItemProps) {
  const animation = useRef(new Animated.Value(focused ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(animation, {
      toValue: focused ? 1 : 0,
      useNativeDriver: false,
      friction: 8,
      tension: 80,
    }).start();
  }, [animation, focused]);

  const width = animation.interpolate({ inputRange: [0, 1], outputRange: [48, 108] });

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: focused }}
      accessibilityLabel={accessibilityLabel ?? label}
      style={styles.itemPressable}
    >
      <Animated.View
        style={[
          styles.item,
          { width, backgroundColor: focused ? activeBackground : 'transparent' },
        ]}
      >
        <Icon size={21} color={color} />

        {focused && (
          <Animated.Text numberOfLines={1} style={[styles.label, { color }]}>
            {label}
          </Animated.Text>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { position: 'absolute', left: 16, right: 16, bottom: 0, alignItems: 'center' },
  dock: {
    minHeight: 66,
    width: '100%',
    borderRadius: 36,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 5,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    elevation: 8,
  },
  itemPressable: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  item: {
    height: 48,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    overflow: 'hidden',
  },
  label: { fontSize: 11, fontWeight: '600' },
});
