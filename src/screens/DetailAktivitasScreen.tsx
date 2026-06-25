import React from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  useColorScheme,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLOR, useThemeColor, useCardStyle } from '../../constants/color';
import { HeaderGradient } from '../components/HeaderGradient';

import { BlurView } from 'expo-blur';
import { FadeInView } from '../components/FadeInView';
import { Platform, Linking } from 'react-native';
// @ts-ignore
import { MapComponent } from '../components/MapComponent';

export const DetailAktivitasScreen = () => {
  const params = useLocalSearchParams();
  const router = useRouter();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  // Theme hooks
  const background = useThemeColor('background');
  const textPrimary = useThemeColor('textPrimary');
  const textSecondary = useThemeColor('textSecondary');
  const primary = useThemeColor('primary');
  const cardStyle = useCardStyle();

  // Extract navigation parameters
  const { activityName, category, time, location, description, latitude, longitude } = params;

  const lat = latitude ? parseFloat(latitude as string) : undefined;
  const lng = longitude ? parseFloat(longitude as string) : undefined;
  const hasCoordinates = lat !== undefined && !isNaN(lat) && lng !== undefined && !isNaN(lng);

  const isCollege = category === 'Kuliah';
  const categoryTheme = isCollege
    ? {
        bg: isDark ? 'rgba(99, 102, 241, 0.15)' : 'rgba(99, 102, 241, 0.1)',
        text: primary,
        icon: 'book-open-variant' as const,
        indicatorColor: '#6366F1',
      }
    : {
        bg: isDark ? 'rgba(34, 211, 238, 0.15)' : 'rgba(34, 211, 238, 0.1)',
        text: isDark ? '#22D3EE' : COLOR.light.secondary,
        icon: 'briefcase-outline' as const,
        indicatorColor: '#06B6D4',
      };

  return (
    <View className="flex-1" style={{ backgroundColor: background }}>
      {/* Decorative Blob */}
      <View className="absolute top-0 right-0 opacity-40" pointerEvents="none">
         <BlurView intensity={100} tint={isDark ? "dark" : "light"} className="w-[300px] h-[300px] rounded-full -top-10 -right-20 bg-indigo-500/20 blur-3xl" />
      </View>

      <HeaderGradient
        title="Detail Aktivitas"
        onBackPress={() => router.back()}
      />

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        {/* Main Header Info Card */}
        <FadeInView delay={0} duration={600}>
          <View 
            className="p-5 mb-5 overflow-hidden"
            style={[
              cardStyle,
              { borderLeftColor: categoryTheme.indicatorColor, borderLeftWidth: 4 }
            ]}
          >
            {/* Category Badge */}
            <View className="flex-row items-center px-3 py-1.5 rounded-xl self-start mb-4" style={{ backgroundColor: categoryTheme.bg }}>
              <MaterialCommunityIcons name={categoryTheme.icon} size={14} color={categoryTheme.text} />
              <Text className="text-[11px] font-extrabold ml-1.5" style={{ color: categoryTheme.text }}>
                {category || 'Umum'}
              </Text>
            </View>

            <Text className="text-[20px] font-heading-extrabold tracking-tight mb-4" style={{ color: textPrimary, lineHeight: 28 }}>{activityName || 'Nama Kegiatan'}</Text>
            <View className="h-px w-full my-4" style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }} />

            {/* Time block */}
            <View className="flex-row items-center mb-4">
              <View className="w-11 h-11 rounded-2xl justify-center items-center bg-slate-100 dark:bg-slate-800 mr-3.5">
                <MaterialCommunityIcons name="clock-outline" size={20} color={primary} />
              </View>
              <View className="flex-1">
                <Text className="text-[10px] font-bold uppercase tracking-wider mb-0.5" style={{ color: textSecondary }}>Waktu & Jadwal</Text>
                <Text className="text-[14px] font-extrabold" style={{ color: textPrimary }}>{time || '-'}</Text>
              </View>
            </View>

            {/* Location block */}
            <View className="flex-row items-center">
              <View className="w-11 h-11 rounded-2xl justify-center items-center bg-slate-100 dark:bg-slate-800 mr-3.5">
                <MaterialCommunityIcons name="map-marker-outline" size={20} color={primary} />
              </View>
              <View className="flex-1">
                <Text className="text-[10px] font-bold uppercase tracking-wider mb-0.5" style={{ color: textSecondary }}>Lokasi Kegiatan</Text>
                <Text className="text-[14px] font-extrabold" style={{ color: textPrimary }}>{location || '-'}</Text>
              </View>
            </View>
          </View>
        </FadeInView>

        {/* Detailed Description Card */}
        <FadeInView delay={0} duration={600}>
          <View 
            className="p-5 mb-5"
            style={cardStyle}
          >
            <View className="flex-row items-center mb-4">
              <MaterialCommunityIcons name="format-align-left" size={18} color={primary} />
              <Text className="text-[15px] font-heading-extrabold ml-2" style={{ color: textPrimary }}>Deskripsi Rinci</Text>
            </View>
            <View className="h-px w-full mb-4" style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }} />
            
            <Text className="text-[13px] font-medium leading-6" style={{ color: textPrimary }}>
              {description || 'Tidak ada deskripsi detail untuk aktivitas ini.'}
            </Text>
          </View>
        </FadeInView>

        {/* Map View Card */}
        {hasCoordinates && (
          <FadeInView delay={0} duration={600}>
            <View 
              className="p-5 mb-5"
              style={cardStyle}
            >
              <View className="flex-row items-center mb-4 justify-between">
                <View className="flex-row items-center">
                  <MaterialCommunityIcons name="map" size={18} color={primary} />
                  <Text className="text-[15px] font-heading-extrabold ml-2" style={{ color: textPrimary }}>Peta Lokasi</Text>
                </View>
                <TouchableOpacity 
                  onPress={() => Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`)}
                >
                  <Text className="text-[12px] font-bold" style={{ color: primary }}>Buka di Maps</Text>
                </TouchableOpacity>
              </View>
              <View className="h-px w-full mb-4" style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }} />
              
              <View className="w-full h-[200px] rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800">
                <MapComponent 
                  lat={lat} 
                  lng={lng} 
                  activityName={activityName} 
                  location={location} 
                  primary={primary} 
                />
              </View>
            </View>
          </FadeInView>
        )}


      </ScrollView>
    </View>
  );
};

export default DetailAktivitasScreen;
