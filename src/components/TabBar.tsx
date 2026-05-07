import React from 'react';
import { View, Text, Image, Pressable, ImageSourcePropType } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './TabBar.styles';

const TABS: Record<string, { label: string; icon: ImageSourcePropType }> = {
  Home:    { label: 'Taverna', icon: require('../../assets/taverna-menu-icon.png') },
  Map:     { label: 'Reino',   icon: require('../../assets/reino-menu-icon.png') },
  Session: { label: 'Arena',   icon: require('../../assets/arena-menu-icon.png') },
  Profile: { label: 'Mago',    icon: require('../../assets/mago-menu-icon.png') },
};

export function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <LinearGradient
        colors={['#6A6A6A', '#D8D8D8', '#C0C0C0', '#808080']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.topBorder}
      />
      <View style={styles.tabsRow}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const tab = TABS[route.name];
          if (!tab) return null;

          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              style={[styles.tabItem, focused && styles.tabItemSelected]}
              accessibilityRole="button"
              accessibilityState={focused ? { selected: true } : {}}
              accessibilityLabel={descriptors[route.key].options.tabBarAccessibilityLabel}
            >
              {focused && (
                <View style={styles.gem}>
                  <View style={styles.gemInner} />
                </View>
              )}
              {focused && (
                <LinearGradient
                  colors={['#6B2A18', '#8C3520']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                  style={styles.selectedBg}
                />
              )}
              <Image
                source={tab.icon}
                style={focused ? styles.iconSelected : styles.icon}
                resizeMode="contain"
              />
              <Text style={[styles.label, focused && styles.labelSelected]}>
                {tab.label}
              </Text>
              {focused && (
                <>
                  <View style={styles.toothLeftWrapper}>
                    <View style={styles.toothLeft} />
                  </View>
                  <View style={styles.toothRightWrapper}>
                    <View style={styles.toothRight} />
                  </View>
                </>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
