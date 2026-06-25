import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, useColorScheme } from 'react-native';
import { COLOR } from '../../constants/color';

interface SkeletonProps {
  width?: number | string;
  height: number;
  borderRadius?: number;
  style?: any;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height,
  borderRadius = 8,
  style,
}) => {
  const scheme = useColorScheme();
  const shimmerActive = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const shimmerAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerActive, {
          toValue: 0.7,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(shimmerActive, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );

    shimmerAnimation.start();

    return () => shimmerAnimation.stop();
  }, [shimmerActive]);

  const isDark = scheme === 'dark';
  const backgroundColor = isDark ? '#202232' : '#E2E8F0';

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor,
          opacity: shimmerActive,
        },
        style,
      ]}
    />
  );
};

// --- PRESETS FOR SPECIFIC SCREENS ---

export const ProfileSkeleton = () => {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const cardBg = isDark ? COLOR.dark.card : COLOR.light.card;

  return (
    <View style={styles.container}>
      <View style={[styles.card, { backgroundColor: cardBg }]}>
        <View style={styles.center}>
          <Skeleton width={112} height={112} borderRadius={56} style={styles.mb16} />
          <Skeleton width="60%" height={20} borderRadius={10} style={styles.mb8} />
          <Skeleton width="40%" height={14} borderRadius={7} style={styles.mb16} />
        </View>
        <View style={styles.divider} />
        <Skeleton width="90%" height={16} borderRadius={8} style={styles.mb12} />
        <Skeleton width="95%" height={16} borderRadius={8} style={styles.mb12} />
        <Skeleton width="50%" height={16} borderRadius={8} />
      </View>
    </View>
  );
};

export const TimelineSkeleton = () => {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const cardBg = isDark ? COLOR.dark.card : COLOR.light.card;

  return (
    <View style={styles.container}>
      {[1, 2, 3].map((key) => (
        <View key={key} style={styles.timelineRow}>
          <View style={styles.timelineGraphic}>
            <Skeleton width={32} height={32} borderRadius={16} />
          </View>
          <View style={[styles.card, { backgroundColor: cardBg, flex: 1, marginLeft: 8, marginBottom: 20 }]}>
            <Skeleton width="35%" height={20} borderRadius={6} style={styles.mb12} />
            <Skeleton width="80%" height={16} borderRadius={6} style={styles.mb12} />
            <Skeleton width="95%" height={14} borderRadius={6} style={styles.mb8} />
            <Skeleton width="60%" height={14} borderRadius={6} />
          </View>
        </View>
      ))}
    </View>
  );
};

export const ActivitySkeleton = () => {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const cardBg = isDark ? COLOR.dark.card : COLOR.light.card;

  return (
    <View style={styles.container}>
      {[1, 2, 3].map((key) => (
        <View key={key} style={[styles.card, { backgroundColor: cardBg, marginBottom: 16 }]}>
          <View style={[styles.row, styles.mb16]}>
            <Skeleton width={80} height={24} borderRadius={6} />
            <Skeleton width={20} height={20} borderRadius={10} />
          </View>
          <Skeleton width="75%" height={18} borderRadius={6} style={styles.mb12} />
          <View style={styles.divider} />
          <Skeleton width="90%" height={14} borderRadius={6} style={styles.mb8} />
          <Skeleton width="60%" height={14} borderRadius={6} />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  card: {
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  center: {
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timelineRow: {
    flexDirection: 'row',
  },
  timelineGraphic: {
    alignItems: 'center',
    width: 40,
    paddingTop: 12,
  },
  mb8: { marginBottom: 8 },
  mb12: { marginBottom: 12 },
  mb16: { marginBottom: 16 },
  divider: {
    height: 1,
    backgroundColor: 'rgba(150, 150, 150, 0.1)',
    marginVertical: 16,
  },
});
