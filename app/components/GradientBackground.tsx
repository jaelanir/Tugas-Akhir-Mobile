import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { useThemeColor } from '../../constants/color';
import { gradientBackgroundStyles as styles } from '../constants/Colors';

interface Props {
    children: React.ReactNode;
    style?: ViewStyle;
}

export default function GradientBackground({ children, style }: Props) {
    const background = useThemeColor('background');

    return (
        <View className="flex-1" style={StyleSheet.flatten([{ backgroundColor: background }, styles.container, style])}>
            {/* Decorative Backgrounds (Premium style) */}
            <View className="absolute top-[-100px] left-[-50px] w-[300px] h-[300px] bg-[#93C5FD] rounded-[150px] opacity-30" pointerEvents="none" style={{ zIndex: -1 }} />
            <View className="absolute bottom-[100px] right-[-100px] w-[250px] h-[250px] bg-[#C4B5FD] rounded-[125px] opacity-30" pointerEvents="none" style={{ zIndex: -1 }} />
            {children}
        </View>
    );
}

