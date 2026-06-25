import React from 'react';
import { View, Text, TouchableOpacity, Platform, useColorScheme } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLOR, useThemeColor } from '../../constants/color';
import { FadeInView } from './FadeInView';

interface HeaderGradientProps {
  title: string;
  subtitle?: string;
  onBackPress?: () => void;
  rightAction?: {
    icon: keyof typeof MaterialCommunityIcons.glyphMap;
    onPress: () => void;
  };
}

export const HeaderGradient: React.FC<HeaderGradientProps> = ({
  title,
  subtitle,
  onBackPress,
  rightAction,
}) => {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  
  const shadowColor = useThemeColor('shadow');

  return (
    <LinearGradient
      colors={['#3B82F6', '#8B5CF6', '#F97316']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="rounded-b-[40px] overflow-hidden shadow-lg z-50"
      style={{ 
        paddingTop: Platform.OS === 'ios' ? insets.top + 10 : insets.top + 15,
        paddingBottom: 24,
        paddingHorizontal: 20,
        shadowColor: '#8B5CF6',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: isDark ? 0.3 : 0.4,
        shadowRadius: 20,
        elevation: 10,
      }}
    >
      <View className="flex-row items-center justify-between min-h-[48px]">
        {onBackPress ? (
          <TouchableOpacity 
            onPress={onBackPress} 
            className="w-10 h-10 rounded-full bg-white/20 items-center justify-center border border-white/10"
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFF" />
          </TouchableOpacity>
        ) : (
          rightAction && <View className="w-10 h-10" />
        )}
        
        <View className="flex-1 items-center justify-center px-3">
          <FadeInView delay={100} duration={600}>
            <Text 
              numberOfLines={1} 
              className="text-white text-[22px] font-heading-extrabold tracking-tight text-center"
            >
              {title}
            </Text>
          </FadeInView>
          {subtitle ? (
            <FadeInView delay={200} duration={600}>
              <Text 
                numberOfLines={1} 
                className="text-white/80 text-[13px] font-semibold mt-0.5 text-center"
              >
                {subtitle}
              </Text>
            </FadeInView>
          ) : null}
        </View>
        
        {rightAction ? (
          <TouchableOpacity 
            onPress={rightAction.onPress} 
            className="w-10 h-10 rounded-full bg-white/20 items-center justify-center border border-white/10"
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name={rightAction.icon} size={24} color="#FFF" />
          </TouchableOpacity>
        ) : (
          onBackPress && <View className="w-10 h-10" />
        )}
      </View>
    </LinearGradient>
  );
};

export default HeaderGradient;
