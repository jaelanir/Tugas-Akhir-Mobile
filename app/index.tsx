import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import BounceButton from '../src/components/BounceButton';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { FadeInView } from '../src/components/FadeInView';

const ONBOARDING_DATA = [
  {
    title: 'CareerCanvas',
    description: 'Wadah profesional elegan untuk memamerkan perjalanan karir, portofolio, dan pencapaian terbaikmu kepada dunia.'
  },
  {
    title: 'Jejak Pengalaman',
    description: 'Dokumentasikan setiap proyek, pengalaman kerja, dan aktivitas bermakna yang membentuk siapa dirimu saat ini.'
  },
  {
    title: 'Sertifikasi & Keahlian',
    description: 'Tunjukkan latar belakang pendidikan dan keterampilan utamamu untuk membuka peluang tanpa batas di masa depan.'
  }
];

export default function Index() {
  const router = useRouter();
  const [showSplash, setShowSplash] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Tampilkan logo full selama 2.5 detik, lalu pindah ke halaman onboarding
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500); 

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <LinearGradient colors={['#F8FAFC', '#E2E8F0']} style={styles.splashContainer}>
        <View style={styles.circle1} />
        <View style={styles.circle2} />
        
        <FadeInView delay={100} duration={1000} translateYValue={0}>
          <Image 
            source={require('../assets/images/career Canvas.png')} 
            style={styles.fullLogo} 
          />
        </FadeInView>
      </LinearGradient>
    );
  }

  const currentData = ONBOARDING_DATA[currentStep];
  const isLastStep = currentStep === ONBOARDING_DATA.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      router.replace('/login');
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  return (
    <LinearGradient 
      colors={['#F8FAFC', '#E2E8F0']} 
      style={styles.container}
    >
      <View style={styles.circle1} />
      <View style={styles.circle2} />

      <View style={styles.content}>
        
        <FadeInView key={`title-${currentStep}`} delay={200} duration={600} translateYValue={20} style={{ width: '100%', paddingHorizontal: 10 }}>
          <Text 
            style={styles.title}
            adjustsFontSizeToFit={true}
            numberOfLines={1}
          >
            {currentData.title}
          </Text>
        </FadeInView>

        <FadeInView key={`desc-${currentStep}`} delay={400} duration={600} translateYValue={20}>
          <Text style={styles.description}>
            {currentData.description}
          </Text>
        </FadeInView>

        {/* Step Indicators */}
        <FadeInView delay={500} duration={600} style={styles.indicatorContainer}>
          {ONBOARDING_DATA.map((_, index) => (
            <View 
              key={index} 
              style={[
                styles.indicator, 
                currentStep === index ? styles.indicatorActive : styles.indicatorInactive
              ]} 
            />
          ))}
        </FadeInView>

      </View>

      <FadeInView key={`btn-${currentStep}`} delay={600} duration={600} translateYValue={40} style={styles.footer}>
        <BounceButton 
          style={styles.buttonShadow}
          onPress={handleNext}
        >
          <LinearGradient
            colors={['#3B82F6', '#8B5CF6', '#F97316']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>{isLastStep ? 'Mulai Sekarang' : 'Selanjutnya'}</Text>
            <MaterialCommunityIcons name={isLastStep ? "login-variant" : "arrow-right"} size={22} color="#FFF" />
          </LinearGradient>
        </BounceButton>
      </FadeInView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullLogo: {
    width: 280,
    height: 280,
    resizeMode: 'contain',
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 30,
  },
  circle1: {
    position: 'absolute',
    top: -100,
    left: -50,
    width: 300,
    height: 300,
    backgroundColor: '#93C5FD',
    borderRadius: 150,
    opacity: 0.2,
  },
  circle2: {
    position: 'absolute',
    bottom: 100,
    right: -100,
    width: 250,
    height: 250,
    backgroundColor: '#C4B5FD',
    borderRadius: 125,
    opacity: 0.2,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    fontFamily: 'Poppins_800ExtraBold',
    color: '#1E293B',
    marginBottom: 20,
    letterSpacing: -1,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 28,
    paddingHorizontal: 10,
    marginBottom: 40,
  },
  indicatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  indicator: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  indicatorActive: {
    width: 24,
    backgroundColor: '#3B82F6',
  },
  indicatorInactive: {
    width: 8,
    backgroundColor: '#CBD5E1',
  },
  footer: {
    width: '100%',
  },
  buttonShadow: {
    width: '100%',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 8,
    borderRadius: 18,
  },
  buttonGradient: {
    flexDirection: 'row',
    borderRadius: 18, 
    paddingVertical: 18, 
    alignItems: 'center', 
    justifyContent: 'center'
  },
  buttonText: { 
    color: '#FFF', 
    fontWeight: 'bold', 
    fontFamily: 'Poppins_700Bold',
    fontSize: 18,
    marginRight: 10,
    letterSpacing: 0.5,
  }
});
