import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  Image,
  useColorScheme,
  TouchableOpacity,
  Modal,
  Platform,
  Linking,
} from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLOR, useThemeColor, useCardStyle } from '../../constants/color';
import { HeaderGradient } from '../components/HeaderGradient';
import api from '../services/api';
import { Biodata as BiodataType } from '../types';
import { ProfileSkeleton } from '../components/Skeleton';
import { FadeInView } from '../components/FadeInView';

export const BiodataScreen = () => {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  
  const background = useThemeColor('background');
  const textPrimary = useThemeColor('textPrimary');
  const textSecondary = useThemeColor('textSecondary');
  const primary = useThemeColor('primary');
  const cardStyle = useCardStyle();

  const router = useRouter();
  const border = useThemeColor('border');
  const [biodata, setBiodata] = useState<BiodataType | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);
  const [isImageModalVisible, setIsImageModalVisible] = useState(false);
  const [isLogoutModalVisible, setIsLogoutModalVisible] = useState(false);
  const [stats, setStats] = useState({ kuliah: 5, kerja: 3, education: 5 });

  const fetchBiodata = async () => {
    try {
      setError(false);
      const [biodataRes, aktivitasRes, pendidikanRes] = await Promise.all([
        api.get('/api/biodata'),
        api.get('/api/aktivitas'),
        api.get('/api/pendidikan')
      ]);
      setBiodata(biodataRes.data);
      
      const kuliahCount = aktivitasRes.data.filter((act: any) => act.category === 'Kuliah').length;
      const kerjaCount = aktivitasRes.data.filter((act: any) => act.category === 'Kerja').length;
      const eduCount = pendidikanRes.data.length;
      setStats({ kuliah: kuliahCount, kerja: kerjaCount, education: eduCount });
    } catch (err) {
      console.error('Error fetching biodata:', err);
      setError(true);
    } finally {
      setTimeout(() => {
        setLoading(false);
        setRefreshing(false);
      }, 700);
    }
  };

  useEffect(() => {
    fetchBiodata();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchBiodata();
  };

  const performLogout = async () => {
    try {
      setIsLogoutModalVisible(false);
      await AsyncStorage.removeItem('userNim');
      await AsyncStorage.removeItem('userFullName');
      await AsyncStorage.removeItem('isLoggedIn');
      router.replace('/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const renderInfoItem = (icon: keyof typeof MaterialCommunityIcons.glyphMap, label: string, value: string) => (
    <View className="flex-row items-center mb-5 gap-4">
      <View className="w-11 h-11 rounded-full bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 justify-center items-center">
        <MaterialCommunityIcons name={icon} size={20} color="#8B5CF6" />
      </View>
      <View className="flex-1">
        <Text className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: textSecondary }}>{label}</Text>
        <Text className="text-[15px] font-heading-extrabold" style={{ color: textPrimary }}>{value}</Text>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View className="flex-1" style={{ backgroundColor: background }}>
        <HeaderGradient title="Biodata & CV" />
        <ProfileSkeleton />
      </View>
    );
  }

  const getSkillCategoryStyle = (skillName: string) => {
    const name = skillName.toLowerCase();
    
    const isProg = ['sql', 'laravel', 'python', 'kotlin', 'php', 'json', 'javascript'].some(k => name.includes(k));
    if (isProg) return { bg: isDark ? 'rgba(99, 102, 241, 0.15)' : 'rgba(99, 102, 241, 0.08)', text: '#6366F1' };

    const isDesignOrOffice = ['desain', 'image editing', 'powerpoint', 'word', 'excel', 'microsoft'].some(k => name.includes(k));
    if (isDesignOrOffice) return { bg: isDark ? 'rgba(148, 163, 184, 0.15)' : 'rgba(148, 163, 184, 0.08)', text: isDark ? '#94A3B8' : '#64748B' };

    return { bg: isDark ? 'rgba(6, 182, 212, 0.15)' : 'rgba(6, 182, 212, 0.08)', text: isDark ? '#22D3EE' : '#0891B2' };
  };

  return (
    <View className="flex-1" style={{ backgroundColor: background }}>
      {/* Decorative Backgrounds (Premium style) */}
      <View className="absolute top-[-100px] left-[-50px] w-[300px] h-[300px] bg-[#93C5FD] rounded-[150px] opacity-30" pointerEvents="none" style={{ zIndex: -1 }} />
      <View className="absolute bottom-[100px] right-[-100px] w-[250px] h-[250px] bg-[#C4B5FD] rounded-[125px] opacity-30" pointerEvents="none" style={{ zIndex: -1 }} />

      {error || !biodata ? (
        <View className="flex-1 flex-col">
          <HeaderGradient title="Biodata & CV" subtitle="Informasi Lengkap Riwayat Pribadi" />
          <View className="flex-1 justify-center items-center p-10">
            <MaterialCommunityIcons name="alert-decagram" size={60} color={COLOR.light.danger} />
            <Text className="mt-3 text-sm font-bold text-center" style={{ color: textPrimary }}>Gagal mengambil data dari server</Text>
          </View>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[primary]} />}
        >
          <View className="mb-6 z-50">
            <HeaderGradient title="Biodata & CV" subtitle="Informasi Lengkap Riwayat Pribadi" />
          </View>

          <View className="px-5">
          {/* LinkedIn-style profile card */}
          <FadeInView delay={0} duration={600}>
            <View 
              className="overflow-hidden mb-8"
              style={cardStyle}
            >
              <LinearGradient
                colors={['#3B82F6', '#8B5CF6', '#F97316']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="h-[140px] w-full relative overflow-hidden"
              >
                {/* Decorative background circles */}
                <View className="absolute -top-16 -right-10 w-48 h-48 rounded-full border border-white/20" />
                <View className="absolute -bottom-20 -left-16 w-64 h-64 rounded-full border border-white/20" />
              </LinearGradient>

              <View className="items-center -mt-[65px] z-10">
                <TouchableOpacity 
                  className="w-[130px] h-[130px] rounded-full items-center justify-center bg-white overflow-hidden"
                  style={{
                    borderWidth: 4,
                    borderColor: '#FFFFFF',
                    shadowColor: '#8B5CF6',
                    shadowOffset: { width: 0, height: 10 },
                    shadowOpacity: 0.35,
                    shadowRadius: 15,
                    elevation: 10,
                  }}
                  onPress={() => setIsImageModalVisible(true)}
                  activeOpacity={0.85}
                >
                  <Image 
                    source={require('../../assets/images/rdwn.png')} 
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="cover" 
                  />
                </TouchableOpacity>
              </View>

              <View className="p-6 pt-4 items-center">
                <Text 
                  className="text-[20px] font-heading-extrabold tracking-tight text-center w-full" 
                  style={{ color: textPrimary, marginBottom: 2, flexShrink: 1 }}
                  numberOfLines={1}
                  adjustsFontSizeToFit={true}
                  minimumFontScale={0.3}
                >
                  {biodata.fullName}
                </Text>
                <Text 
                  className="text-[13px] font-semibold leading-5 text-center w-full px-2" 
                  style={{ color: textSecondary, flexShrink: 1 }}
                  numberOfLines={2}
                  adjustsFontSizeToFit={true}
                  minimumFontScale={0.7}
                >
                  Head of Computer Network Engineering (TKJ) Program | Vocational School Teacher
                </Text>
                <View className="flex-row items-center mt-4 bg-[#F8FAFC] dark:bg-slate-800/50 px-5 py-2.5 rounded-full border border-[#E2E8F0] dark:border-slate-700">
                  <MaterialCommunityIcons name="map-marker" size={16} color="#8B5CF6" />
                  <Text className="text-[12px] font-bold ml-1.5 text-slate-700 dark:text-slate-300 tracking-wide">
                    {biodata.birthPlace}, Indonesia
                  </Text>
                </View>
              </View>
            </View>
          </FadeInView>

          {/* About Section */}
          <FadeInView delay={0} duration={600}>
            <View 
              className="p-7 mb-6"
              style={cardStyle}
            >
              <View className="flex-row items-center gap-3">
                <View className="w-10 h-10 rounded-full bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 items-center justify-center">
                  <MaterialCommunityIcons name="card-account-details-outline" size={20} color="#8B5CF6" />
                </View>
                <Text className="text-[16px] font-heading-extrabold uppercase tracking-wide" style={{ color: textPrimary }}>Tentang</Text>
              </View>
              <View className="h-px my-3.5" style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }} />
              <Text className="text-[13px] leading-[22px] font-semibold" style={{ color: textPrimary }}>
                Saya adalah pendidik dan praktisi di bidang Teknologi Informasi yang saat ini menjabat sebagai Head of Computer Network Engineering (TKJ) Program sekaligus Guru Produktif SMK. Memiliki komitmen tinggi dalam mengembangkan kompetensi siswa pada bidang jaringan komputer, administrasi sistem, dan teknologi digital. Aktif menciptakan lingkungan pembelajaran yang inovatif, berorientasi pada kebutuhan industri, serta terus memperluas wawasan dan kemampuan dalam pengembangan teknologi informasi, manajemen pendidikan vokasi, dan transformasi digital untuk mendukung peningkatan kualitas lulusan yang kompeten dan siap kerja.
              </Text>
            </View>
          </FadeInView>

          {/* Contact Details Card */}
          <FadeInView delay={0} duration={600}>
            <View 
              className="p-7 mb-6"
              style={cardStyle}
            >
              <View className="flex-row items-center gap-3">
                <View className="w-10 h-10 rounded-full bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 items-center justify-center">
                  <MaterialCommunityIcons name="card-bulleted-settings-outline" size={20} color="#8B5CF6" />
                </View>
                <Text className="text-[16px] font-heading-extrabold uppercase tracking-wide" style={{ color: textPrimary }}>Informasi Personal</Text>
              </View>
              <View className="h-px my-3.5" style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }} />

              {renderInfoItem("gender-male-female", "Jenis Kelamin", biodata.gender)}
              {renderInfoItem("calendar-blank", "Tanggal Lahir", biodata.birthDate)}
              {renderInfoItem("email-outline", "Alamat Email", biodata.email)}
              {renderInfoItem("phone-outline", "Nomor Telepon", biodata.phoneNumber)}
              {renderInfoItem("map-marker-radius-outline", "Alamat Domisili", biodata.address)}
              {biodata.religion && renderInfoItem("book-open-outline", "Agama", biodata.religion)}
              {biodata.instagram && renderInfoItem("instagram", "Instagram", `@${biodata.instagram}`)}
            </View>
          </FadeInView>

          {/* Academic Details Card */}
          <FadeInView delay={0} duration={600}>
            <View className="p-7 mb-6" style={cardStyle}>
              <View className="flex-row items-center gap-3">
                <View className="w-10 h-10 rounded-full bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 items-center justify-center">
                  <MaterialCommunityIcons name="school" size={20} color="#8B5CF6" />
                </View>
                <Text className="text-[16px] font-heading-extrabold uppercase tracking-wide" style={{ color: textPrimary }}>Informasi Akademik</Text>
              </View>
              <View className="h-px my-3.5" style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }} />
              
              {renderInfoItem("book-education-outline", "Program Studi", "Ilmu Komputer")}
              {renderInfoItem("domain", "Fakultas", "Fakultas Teknologi Dan Bisnis")}
              {renderInfoItem("town-hall", "Universitas", "UNIVERSITAS YATSI MADANI")}
            </View>
          </FadeInView>

          {/* Stats Grid */}
          <FadeInView delay={0} duration={600}>
            <View className="flex-row mx-5 justify-between mb-6 gap-2.5">
              <TouchableOpacity 
                className="flex-1 rounded-[24px] py-5 px-3 items-center"
                style={cardStyle}
                activeOpacity={0.6}
                onPress={() => router.push({ pathname: '/aktivitas', params: { filter: 'Kuliah' } })}
              >
                <MaterialCommunityIcons name="book-open-page-variant" size={24} color={primary} />
                <Text className="text-[18px] font-extrabold mt-2" style={{ color: textPrimary }}>{stats.kuliah}</Text>
                <Text className="text-[10px] font-semibold mt-0.5 text-center" style={{ color: textSecondary }}>Aktivitas Kuliah</Text>
                <View className="w-[80%] h-1 rounded-full mt-2.5 overflow-hidden" style={{ backgroundColor: isDark ? '#334155' : '#E2E8F0' }}>
                  <View className="h-full rounded-full" style={{ width: `${Math.min((stats.kuliah / 5) * 100, 100)}%`, backgroundColor: primary }} />
                </View>
              </TouchableOpacity>
              
              <TouchableOpacity 
                className="flex-1 rounded-[24px] py-5 px-3 items-center"
                style={cardStyle}
                activeOpacity={0.6}
                onPress={() => router.push({ pathname: '/aktivitas', params: { filter: 'Kerja' } })}
              >
                <MaterialCommunityIcons name="briefcase-check" size={24} color={COLOR.secondaryGradient[0]} />
                <Text className="text-[18px] font-extrabold mt-2" style={{ color: textPrimary }}>{stats.kerja}</Text>
                <Text className="text-[10px] font-semibold mt-0.5 text-center" style={{ color: textSecondary }}>Aktivitas Kerja</Text>
                <View className="w-[80%] h-1 rounded-full mt-2.5 overflow-hidden" style={{ backgroundColor: isDark ? '#334155' : '#E2E8F0' }}>
                  <View className="h-full rounded-full" style={{ width: `${Math.min((stats.kerja / 3) * 100, 100)}%`, backgroundColor: COLOR.secondaryGradient[0] }} />
                </View>
              </TouchableOpacity>

              <TouchableOpacity 
                className="flex-1 rounded-[24px] py-5 px-3 items-center"
                style={cardStyle}
                activeOpacity={0.6}
                onPress={() => router.push('/pendidikan')}
              >
                <MaterialCommunityIcons name="trophy-outline" size={24} color="#ff9f43" />
                <Text className="text-[18px] font-extrabold mt-2" style={{ color: textPrimary }}>{stats.education}</Text>
                <Text className="text-[10px] font-semibold mt-0.5 text-center" style={{ color: textSecondary }}>Milestones Edu</Text>
                <View className="w-[80%] h-1 rounded-full mt-2.5 overflow-hidden" style={{ backgroundColor: isDark ? '#334155' : '#E2E8F0' }}>
                  <View className="h-full rounded-full" style={{ width: `${Math.min((stats.education / 5) * 100, 100)}%`, backgroundColor: '#ff9f43' }} />
                </View>
              </TouchableOpacity>
            </View>
          </FadeInView>

          {/* Technical Skills Card */}
          <FadeInView delay={0} duration={600}>
            <View 
              className="p-7 mb-6"
              style={cardStyle}
            >
              <View className="flex-row items-center gap-3">
                <View className="w-10 h-10 rounded-full bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 items-center justify-center">
                  <MaterialCommunityIcons name="laptop" size={20} color="#8B5CF6" />
                </View>
                <Text className="text-[16px] font-heading-extrabold uppercase tracking-wide" style={{ color: textPrimary }}>Keahlian Teknis</Text>
              </View>
              <View className="h-px my-3.5" style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }} />
              
              <View className="flex-row flex-wrap gap-2">
                {[...biodata.skills].sort((a, b) => a.length - b.length).map((skill, index) => {
                  const style = getSkillCategoryStyle(skill);
                  return (
                    <View key={`skill-${index}`} className="px-3 py-2 rounded-xl border border-white/10" style={{ backgroundColor: style.bg }}>
                      <Text className="text-[13px] font-bold" style={{ color: style.text }}>{skill}</Text>
                    </View>
                  );
                })}
              </View>
            </View>
          </FadeInView>

          {/* Certificates Card */}
          <FadeInView delay={0} duration={600}>
            <View 
              className="p-7 mb-6"
              style={cardStyle}
            >
              <View className="flex-row items-center gap-3">
                <View className="w-10 h-10 rounded-full bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 items-center justify-center">
                  <MaterialCommunityIcons name="certificate" size={20} color="#8B5CF6" />
                </View>
                <Text className="text-[16px] font-heading-extrabold uppercase tracking-wide" style={{ color: textPrimary }}>Sertifikat & Organisasi</Text>
              </View>
              <View className="h-px my-3.5" style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }} />

              <View className="mt-1">
                {biodata.certificates.map((cert, index) => (
                  <View key={`cert-${index}`} className={`flex-row items-center py-3 gap-3 ${index !== biodata.certificates.length - 1 ? 'border-b border-slate-200/50 dark:border-slate-700/50' : ''}`}>
                    <MaterialCommunityIcons name="check-decagram" size={18} color={COLOR.secondaryGradient[0]} />
                    <Text className="text-[13px] font-bold flex-1 leading-5" style={{ color: textPrimary }}>{cert}</Text>
                  </View>
                ))}
              </View>
            </View>
          </FadeInView>

          {/* Quick Menu Actions */}
          <FadeInView delay={0} duration={600}>
            <View className="p-7 mb-6" style={cardStyle}>
              <View className="flex-row items-center gap-3">
                <View className="w-10 h-10 rounded-full bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 items-center justify-center">
                  <MaterialCommunityIcons name="lightning-bolt" size={20} color="#8B5CF6" />
                </View>
                <Text className="text-[16px] font-heading-extrabold uppercase tracking-wide" style={{ color: textPrimary }}>Aksi Cepat</Text>
              </View>
              <View className="h-px my-3.5" style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }} />
              
              <View className="flex-row flex-wrap gap-2.5">
                <TouchableOpacity 
                  className="flex-1 min-w-[120px] flex-row items-center justify-center py-3.5 px-3 border border-slate-200 dark:border-slate-700 rounded-2xl gap-2 bg-[#F8FAFC]/50 dark:bg-slate-800/50" 
                  onPress={() => Linking.openURL('https://github.com/jaelanir')}
                  activeOpacity={0.7}
                >
                  <MaterialCommunityIcons name="github" size={20} color={primary} />
                  <Text className="text-[12px] font-bold" style={{ color: textPrimary }}>GitHub</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  className="flex-1 min-w-[120px] flex-row items-center justify-center py-3.5 px-3 border border-slate-200 dark:border-slate-700 rounded-2xl gap-2 bg-[#F8FAFC]/50 dark:bg-slate-800/50" 
                  onPress={() => Linking.openURL('https://www.instagram.com/rdwn_jyyy')}
                  activeOpacity={0.7}
                >
                  <MaterialCommunityIcons name="instagram" size={20} color={primary} />
                  <Text className="text-[12px] font-bold" style={{ color: textPrimary }}>Instagram</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  className="flex-1 min-w-[120px] flex-row items-center justify-center py-3.5 px-3 border border-slate-200 dark:border-slate-700 rounded-2xl gap-2 bg-[#F8FAFC]/50 dark:bg-slate-800/50" 
                  onPress={() => Linking.openURL('https://wa.me/6285875614564')}
                  activeOpacity={0.7}
                >
                  <MaterialCommunityIcons name="whatsapp" size={20} color={primary} />
                  <Text className="text-[12px] font-bold" style={{ color: textPrimary }}>WhatsApp</Text>
                </TouchableOpacity>
              </View>
            </View>
          </FadeInView>

          {/* Logout Button */}
          <FadeInView delay={0} duration={600}>
            <View className="px-5 mt-2 mb-10">
              <TouchableOpacity 
                onPress={() => setIsLogoutModalVisible(true)} 
                className="flex-row items-center justify-center py-4 px-6 border-[1.5px] border-red-500/40 bg-red-500/5 rounded-3xl"
                activeOpacity={0.5}
              >
                <MaterialCommunityIcons name="logout" size={20} color="#EF4444" style={{ marginRight: 8 }} />
                <Text className="text-[#EF4444] font-bold text-[15px] tracking-wide">Keluar Akun</Text>
              </TouchableOpacity>
            </View>
          </FadeInView>
          </View>
        </ScrollView>
      )}

      {/* Full Screen Image Viewer Modal */}
      <Modal
        visible={isImageModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsImageModalVisible(false)}
      >
        <View className="flex-1 bg-black/90 justify-center items-center">
          <TouchableOpacity 
            className="w-full h-full justify-center items-center"
            activeOpacity={1} 
            onPress={() => setIsImageModalVisible(false)}
          >
            <Image 
              source={require('../../assets/images/rdwn.png')} 
              style={{ width: '95%', height: '75%' }}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <TouchableOpacity 
            className="absolute right-6 w-11 h-11 rounded-full bg-white/25 justify-center items-center z-50"
            style={{ top: Platform.OS === 'ios' ? 60 : 40 }}
            onPress={() => setIsImageModalVisible(false)}
          >
            <MaterialCommunityIcons name="close" size={30} color="#FFF" />
          </TouchableOpacity>
        </View>
      </Modal>

      {/* Custom Logout Confirmation Modal */}
      <Modal
        visible={isLogoutModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsLogoutModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/60 px-5">
          <View className="w-full max-w-sm rounded-[28px] p-7 items-center shadow-2xl" style={{ backgroundColor: isDark ? '#1E293B' : '#FFFFFF' }}>
            <View className="w-16 h-16 rounded-full bg-red-500/10 justify-center items-center mb-5">
              <MaterialCommunityIcons name="logout-variant" size={32} color="#EF4444" />
            </View>
            <Text className="text-[20px] font-heading-extrabold text-center mb-2.5" style={{ color: textPrimary }}>Keluar dari Akun?</Text>
            <Text className="text-[14px] leading-6 text-center mb-7" style={{ color: textSecondary }}>Apakah Anda yakin ingin keluar dari akun CareerCanvas Anda saat ini?</Text>
            
            <View className="flex-row w-full gap-3">
              <TouchableOpacity 
                className="flex-1 py-3.5 rounded-2xl items-center justify-center"
                style={{ backgroundColor: isDark ? '#334155' : '#F1F5F9' }}
                onPress={() => setIsLogoutModalVisible(false)}
                activeOpacity={0.7}
              >
                <Text className="text-[15px] font-bold" style={{ color: textPrimary }}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                className="flex-1 py-3.5 rounded-2xl items-center justify-center bg-red-500"
                onPress={performLogout}
                activeOpacity={0.7}
              >
                <Text className="text-[15px] font-bold text-white">Logout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default BiodataScreen;
