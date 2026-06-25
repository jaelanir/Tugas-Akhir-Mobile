import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  useColorScheme,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLOR, useThemeColor, useCardStyle } from '../../constants/color';
import { HeaderGradient } from '../components/HeaderGradient';
import api from '../services/api';
import { Activity } from '../types';
import { ActivitySkeleton } from '../components/Skeleton';
import { FadeInView } from '../components/FadeInView';

type FilterType = 'Semua' | 'Kuliah' | 'Kerja';

export const AktivitasScreen = () => {
  const router = useRouter();
  const { filter } = useLocalSearchParams<{ filter?: FilterType }>();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  const background = useThemeColor('background');
  const primary = useThemeColor('primary');
  const textPrimary = useThemeColor('textPrimary');
  const textSecondary = useThemeColor('textSecondary');
  const cardStyle = useCardStyle();

  const [activities, setActivities] = useState<Activity[]>([]);
  const [filteredActivities, setFilteredActivities] = useState<Activity[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('Semua');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);

  const fetchActivities = async () => {
    try {
      setError(false);
      const response = await api.get('/api/aktivitas');
      setActivities(response.data);
      applyFilter(response.data, selectedFilter);
    } catch (err) {
      console.error('Error fetching activities:', err);
      setError(true);
    } finally {
      setTimeout(() => {
        setLoading(false);
        setRefreshing(false);
      }, 700);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  useEffect(() => {
    if (filter && (filter === 'Semua' || filter === 'Kuliah' || filter === 'Kerja')) {
      setSelectedFilter(filter);
      applyFilter(activities, filter);
    }
  }, [filter, activities]);

  const applyFilter = (data: Activity[], filter: FilterType) => {
    if (filter === 'Semua') {
      setFilteredActivities(data);
    } else {
      setFilteredActivities(data.filter(act => act.category === filter));
    }
  };

  const handleFilterChange = (filter: FilterType) => {
    setSelectedFilter(filter);
    applyFilter(activities, filter);
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchActivities();
  };

  const handleActivityPress = (activity: Activity) => {
    router.push({
      pathname: '/detail-aktivitas',
      params: {
        id: activity.id,
        activityName: activity.activityName,
        category: activity.category,
        time: activity.time,
        location: activity.location,
        description: activity.description,
        latitude: activity.coordinates?.latitude,
        longitude: activity.coordinates?.longitude,
      },
    });
  };

  const getCategoryTheme = (category: string) => {
    if (category === 'Kuliah') {
      return {
        bg: isDark ? 'rgba(99, 102, 241, 0.15)' : '#EEF2FF',
        cardBg: isDark ? 'rgba(49, 46, 129, 0.5)' : 'rgba(238, 242, 255, 0.95)',
        text: primary,
        icon: 'book-open-variant' as const,
        indicatorColor: '#6366F1',
      };
    }
    return {
      bg: isDark ? 'rgba(6, 182, 212, 0.15)' : '#ECFEFF',
      cardBg: isDark ? 'rgba(8, 145, 178, 0.3)' : 'rgba(236, 254, 255, 0.95)',
      text: isDark ? '#22D3EE' : '#0891B2',
      icon: 'briefcase-outline' as const,
      indicatorColor: '#06B6D4',
    };
  };

  const renderFilterButton = (filter: FilterType) => {
    const isActive = selectedFilter === filter;
    
    if (isActive) {
      return (
        <TouchableOpacity
          key={filter}
          onPress={() => handleFilterChange(filter)}
          activeOpacity={0.8}
          className="flex-1 max-w-[110px] rounded-full overflow-hidden shadow-sm"
          style={{ shadowColor: primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 6, elevation: 4 }}
        >
          <LinearGradient
            colors={COLOR.primaryGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            className="py-2.5 items-center justify-center"
          >
            <Text className="text-white text-[13px] font-heading-extrabold tracking-wide">{filter}</Text>
          </LinearGradient>
        </TouchableOpacity>
      );
    }

    return (
      <TouchableOpacity
        key={filter}
        onPress={() => handleFilterChange(filter)}
        className="flex-1 max-w-[110px] py-2.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 items-center justify-center"
        activeOpacity={0.7}
      >
        <Text className="text-[13px] font-bold" style={{ color: textSecondary }}>{filter}</Text>
      </TouchableOpacity>
    );
  };

  const renderActivityItem = ({ item, index }: { item: Activity; index: number }) => {
    const theme = getCategoryTheme(item.category);

    return (
      <FadeInView delay={0} duration={500}>
        <TouchableOpacity
          className="mx-5 overflow-hidden mb-5"
          style={[
            cardStyle, 
            { borderLeftColor: theme.indicatorColor, borderLeftWidth: 6 }
          ]}
          onPress={() => handleActivityPress(item)}
          activeOpacity={0.75}
        >
          <BlurView 
            intensity={isDark ? 20 : 60} 
            tint={isDark ? 'dark' : 'light'} 
            className="p-5"
            style={{ backgroundColor: theme.cardBg }}
          >
            <View className="flex-row justify-between items-center mb-3">
              <View className="flex-row items-center px-2.5 py-1.5 rounded-xl gap-1.5" style={{ backgroundColor: theme.bg }}>
                <MaterialCommunityIcons name={theme.icon} size={14} color={theme.text} />
                <Text className="text-[11px] font-bold" style={{ color: theme.text }}>{item.category}</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={20} color={textSecondary} />
            </View>

            <Text className="text-base font-heading-extrabold tracking-tight" style={{ color: textPrimary }}>{item.activityName}</Text>
            
            <View className="h-px w-full my-3" style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }} />

            <View className="flex-row items-center mb-2 gap-2">
              <MaterialCommunityIcons name="clock-outline" size={16} color={textSecondary} />
              <Text numberOfLines={1} className="text-[13px] font-semibold flex-1" style={{ color: textSecondary }}>{item.time}</Text>
            </View>

            <View className="flex-row items-center gap-2">
              <MaterialCommunityIcons name="map-marker-outline" size={16} color={textSecondary} />
              <Text numberOfLines={1} className="text-[13px] font-semibold flex-1" style={{ color: textSecondary }}>{item.location}</Text>
            </View>
          </BlurView>
        </TouchableOpacity>
      </FadeInView>
    );
  };


  return (
    <View className="flex-1" style={{ backgroundColor: background }}>
      {/* Decorative Backgrounds (Premium style) */}
      <View className="absolute top-[-100px] left-[-50px] w-[300px] h-[300px] bg-[#93C5FD] rounded-[150px] opacity-30" pointerEvents="none" style={{ zIndex: -1 }} />
      <View className="absolute bottom-[100px] right-[-100px] w-[250px] h-[250px] bg-[#C4B5FD] rounded-[125px] opacity-30" pointerEvents="none" style={{ zIndex: -1 }} />

      {loading ? (
        <View className="flex-1">
          <HeaderGradient title="Aktivitas Harian" subtitle="Jadwal & Agenda Rutinitas Kerja-Kuliah" />
          <ActivitySkeleton />
        </View>
      ) : error ? (
        <View className="flex-1">
          <HeaderGradient title="Aktivitas Harian" subtitle="Jadwal & Agenda Rutinitas Kerja-Kuliah" />
          <View className="flex-1 justify-center items-center p-10">
            <MaterialCommunityIcons name="alert-decagram" size={60} color={COLOR.light.danger} />
            <Text className="mt-3 text-sm font-bold text-center" style={{ color: textPrimary }}>Gagal mengambil data aktivitas</Text>
          </View>
        </View>
      ) : (
        <FlatList
          className="flex-1"
          data={filteredActivities}
          renderItem={renderActivityItem}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={
            <>
              <HeaderGradient title="Aktivitas Harian" subtitle="Jadwal & Agenda Rutinitas Kerja-Kuliah" />
              <FadeInView delay={0} duration={500}>
                <View className="flex-row justify-center px-5 mt-5 mb-4 gap-3">
                  {(['Semua', 'Kuliah', 'Kerja'] as FilterType[]).map(renderFilterButton)}
                </View>
              </FadeInView>

            </>
          }
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          onRefresh={onRefresh}
          refreshing={refreshing}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[primary]} />}
          ListEmptyComponent={
            <View className="items-center mt-20 gap-3">
              <MaterialCommunityIcons name="calendar-blank" size={50} color={textSecondary} className="opacity-50" />
              <Text className="text-sm font-bold text-center" style={{ color: textSecondary }}>Tidak ada aktivitas di kategori ini.</Text>
            </View>
          }
        />
      )}

    </View>
  );
};

export default AktivitasScreen;
