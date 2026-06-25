import React, { useRef } from 'react';
import { Animated, TouchableOpacity, TouchableOpacityProps, StyleSheet, GestureResponderEvent } from 'react-native';

interface Props extends TouchableOpacityProps {
  children: React.ReactNode;
  scaleTo?: number;
}

export default function BounceButton({ children, scaleTo = 0.95, activeOpacity = 0.6, style, onPressIn, onPressOut, ...props }: Props) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = (e: GestureResponderEvent) => {
    Animated.spring(scale, {
      toValue: scaleTo,
      useNativeDriver: true,
      speed: 20,
      bounciness: 10
    }).start();
    if (onPressIn) onPressIn(e);
  };

  const handlePressOut = (e: GestureResponderEvent) => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
      bounciness: 10
    }).start();
    if (onPressOut) onPressOut(e);
  };

  return (
    <Animated.View style={StyleSheet.flatten([style, { transform: [{ scale }] }]) as any}>
        <TouchableOpacity
            activeOpacity={activeOpacity}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            style={[{ width: '100%', height: '100%' }]}
            {...props}
        >
          {children}
        </TouchableOpacity>
    </Animated.View>
  );
}
