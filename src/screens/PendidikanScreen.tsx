import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  SafeAreaView,
  useColorScheme,
  Animated,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { COLOR, useThemeColor, useCardStyle } from '../../constants/color';
import { HeaderGradient } from '../components/HeaderGradient';
import api from '../services/api';
import { Education } from '../types';
import { TimelineSkeleton } from '../components/Skeleton';
import { FadeInView } from '../components/FadeInView';

const { width } = Dimensions.get('window');

const PulsingHalo = ({ isDark }: { isDark: boolean }) => {
  const pulseAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [pulseAnim]);

  const scale = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.8, 1.4],
  });

  const opacity = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.6, 0],
  });

  return (
    <Animated.View
      className="absolute w-10 h-10 rounded-full"
      style={{
        backgroundColor: isDark ? 'rgba(34, 211, 238, 0.4)' : 'rgba(99, 102, 241, 0.3)',
        transform: [{ scale }],
        opacity,
      }}
    />
  );
};

export const PendidikanScreen = () => {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  const background = useThemeColor('background');
  const primary = useThemeColor('primary');
  const textPrimary = useThemeColor('textPrimary');
  const textSecondary = useThemeColor('textSecondary');
  const border = useThemeColor('border');
  const cardStyle = useCardStyle();

  const [educationList, setEducationList] = useState<Education[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);

  const fetchEducation = async () => {
    try {
      setError(false);
      const response = await api.get('/api/pendidikan');
      setEducationList(response.data);
    } catch (err) {
      console.error('Error fetching education:', err);
      setError(true);
    } finally {
      setTimeout(() => {
        setLoading(false);
        setRefreshing(false);
      }, 700);
    }
  };

  useEffect(() => {
    fetchEducation();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchEducation();
  };

  const getTimelineIcon = (schoolName: string) => {
    const name = schoolName.toLowerCase();
    if (name.includes('tk')) return 'baby-carriage';
    if (name.includes('sd')) return 'school-outline';
    if (name.includes('smp')) return 'book-open-outline';
    if (name.includes('smk') || name.includes('sma')) return 'book-open-page-variant-outline';
    return 'chair-school';
  };

  const getEducationStatus = (schoolName: string) => {
    const name = schoolName.toLowerCase();
    if (name.includes('universitas') || name.includes('binus') || name.includes('tinggi')) {
      return { 
        label: 'Sedang Berjalan', 
        gradient: ['#38BDF8', '#0284C7'] as const,
        textColor: '#E0F2FE'
      };
    }
    return { 
      label: 'Selesai', 
      gradient: ['#34D399', '#059669'] as const,
      textColor: '#D1FAE5'
    };
  };

  const renderTimelineItem = ({ item, index }: { item: Education; index: number }) => {
    const isFirst = index === 0;
    const isLast = index === educationList.length - 1;
    const iconName = getTimelineIcon(item.schoolName);
    const status = getEducationStatus(item.schoolName);

    return (
      <FadeInView delay={0} duration={600}>
        <View className="flex-row min-h-[140px] px-5">
          {/* Timeline Graphic */}
          <View className="items-center w-12 justify-center">
            {/* Top Line */}
            <View className={`flex-1 w-0 border-l-2 border-dashed ${isFirst ? 'border-transparent' : isDark ? 'border-slate-700' : 'border-slate-300'}`} />
            
            {/* Node */}
            <View className="relative w-10 h-10 items-center justify-center my-2">
              <PulsingHalo isDark={isDark} />
              <View className="w-8 h-8 rounded-full items-center justify-center z-10" style={{ backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderWidth: 2, borderColor: primary }}>
                <MaterialCommunityIcons name={iconName} size={14} color={primary} />
              </View>
            </View>
            
            {/* Bottom Line */}
            <View className={`flex-1 w-0 border-l-2 border-dashed ${isLast ? 'border-transparent' : isDark ? 'border-slate-700' : 'border-slate-300'}`} />
          </View>

          {/* Card Content (Glassmorphism) */}
          <View className="flex-1 ml-4 mb-6 relative">
            <View
              className="flex-1 p-5 overflow-hidden"
              style={cardStyle}
            >
              {/* Card Header Row */}
              <View className="flex-row justify-between items-center mb-3">
                <View className="flex-row items-center px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 gap-1.5">
                  <MaterialCommunityIcons name="calendar-range" size={12} color={primary} />
                  <Text className="text-xs font-bold" style={{ color: primary }}>
                    {item.startYear} - {item.endYear}
                  </Text>
                </View>

                <LinearGradient
                  colors={status.gradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  className="px-2.5 py-1 rounded-md"
                >
                  <Text className="text-[10px] font-bold" style={{ color: status.textColor }}>
                    {status.label}
                  </Text>
                </LinearGradient>
              </View>

              <Text className="text-base font-heading-extrabold mb-1" style={{ color: textPrimary, letterSpacing: -0.3 }}>
                {item.schoolName}
              </Text>

              {item.major && (
                <View className="flex-row items-center mt-1 gap-1.5">
                  <MaterialCommunityIcons name="tag-outline" size={14} color={isDark ? '#22D3EE' : '#06B6D4'} />
                  <Text className="text-[13px] font-bold" style={{ color: isDark ? '#22D3EE' : '#06B6D4' }}>
                    {item.major}
                  </Text>
                </View>
              )}

              <Text className="text-[13px] mt-3 leading-5 font-medium" style={{ color: textSecondary }}>
                {item.description}
              </Text>
            </View>
          </View>
        </View>
      </FadeInView>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: background }}>
      {/* Decorative Backgrounds (Premium style) */}
      <View className="absolute top-[-100px] left-[-50px] w-[300px] h-[300px] bg-[#93C5FD] rounded-[150px] opacity-30" pointerEvents="none" style={{ zIndex: -1 }} />
      <View className="absolute bottom-[100px] right-[-100px] w-[250px] h-[250px] bg-[#C4B5FD] rounded-[125px] opacity-30" pointerEvents="none" style={{ zIndex: -1 }} />

      {loading ? (
        <View style={{ flex: 1 }}>
          <HeaderGradient title="Riwayat Pendidikan" subtitle="Jalur Edukasi & Pencapaian Akademik" />
          <TimelineSkeleton />
        </View>
      ) : error ? (
        <View style={{ flex: 1 }}>
          <HeaderGradient title="Riwayat Pendidikan" subtitle="Jalur Edukasi & Pencapaian Akademik" />
          <View className="flex-1 justify-center items-center p-10">
            <MaterialCommunityIcons name="alert-decagram" size={60} color={COLOR.light.danger} />
            <Text className="mt-3 text-sm font-bold text-center" style={{ color: textPrimary }}>
              Gagal mengambil data pendidikan
            </Text>
          </View>
        </View>
      ) : (
        <FlatList
          style={{ flex: 1 }}
          data={educationList}
          renderItem={renderTimelineItem}
          ListHeaderComponent={
            <View className="mb-6 z-50">
              <HeaderGradient title="Riwayat Pendidikan" subtitle="Jalur Edukasi & Pencapaian Akademik" />
            </View>
          }
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingTop: 0, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
          onRefresh={onRefresh}
          refreshing={refreshing}
          ListEmptyComponent={
            <View className="items-center mt-12">
              <Text className="text-sm font-semibold" style={{ color: textSecondary }}>
                Tidak ada data pendidikan.
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
};

export default PendidikanScreen;
