import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Image } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { FadeInView } from '../components/FadeInView';

export const LoginScreen = () => {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      alert('Mohon isi Username dan Password');
      return;
    }

    if (username !== 'RIDWAN' || password !== '23050942') {
      alert('Username atau Password salah');
      return;
    }

    setLoading(true);
    setTimeout(async () => {
      try {
        await AsyncStorage.setItem('isLoggedIn', 'true');
        await AsyncStorage.setItem('userNim', username);
        setLoading(false);
        router.replace('/(tabs)/biodata');
      } catch (error) {
        setLoading(false);
        alert('Gagal melakukan login');
      }
    }, 1000);
  };

  return (
    <LinearGradient colors={['#F8FAFC', '#E2E8F0']} style={styles.container}>
      <View style={styles.circle1} />
      <View style={styles.circle2} />
      
      <View style={styles.cardContainer}>
        <FadeInView delay={0} duration={800} translateYValue={40} style={styles.card}>
          
          <FadeInView delay={0} duration={800} translateYValue={20} style={{ alignItems: 'center', width: '100%' }}>
            <Image 
              source={require('../../assets/images/career Canvas.png')} 
              style={styles.logo} 
            />
            <Text style={styles.appName}>CareerCanvas</Text>
            <Text style={styles.subtitle}>Build Your Professional Future</Text>
          </FadeInView>
          
          <FadeInView delay={0} duration={800} translateYValue={20} style={styles.inputContainer}>
            <View style={styles.inputWrapper}>
              <MaterialCommunityIcons name="account-outline" size={22} color="#64748B" style={styles.inputIcon} />
              <TextInput 
                style={styles.input} 
                placeholder="Username" 
                placeholderTextColor="#94A3B8"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
              />
            </View>
            
            <View style={styles.inputWrapper}>
              <MaterialCommunityIcons name="lock-outline" size={22} color="#64748B" style={styles.inputIcon} />
              <TextInput 
                style={styles.input} 
                placeholder="Password" 
                secureTextEntry 
                placeholderTextColor="#94A3B8"
                value={password}
                onChangeText={setPassword}
              />
            </View>
          </FadeInView>

          <FadeInView delay={0} duration={800} translateYValue={20} style={{ width: '100%', marginTop: 15 }}>
            <TouchableOpacity 
              style={styles.buttonShadow} 
              onPress={handleLogin} 
              disabled={loading}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={['#3B82F6', '#8B5CF6', '#F97316']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.buttonGradient}
              >
                {loading ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <>
                    <Text style={styles.buttonText}>Sign In</Text>
                    <MaterialCommunityIcons name="arrow-right" size={22} color="#FFF" />
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>
          </FadeInView>

        </FadeInView>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  circle1: {
    position: 'absolute',
    top: -100,
    left: -50,
    width: 300,
    height: 300,
    backgroundColor: '#93C5FD',
    borderRadius: 150,
    opacity: 0.3,
  },
  circle2: {
    position: 'absolute',
    bottom: 100,
    right: -100,
    width: 250,
    height: 250,
    backgroundColor: '#C4B5FD',
    borderRadius: 125,
    opacity: 0.3,
  },
  cardContainer: {
    width: '90%',
    maxWidth: 420,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: { 
    backgroundColor: 'rgba(255, 255, 255, 0.85)', 
    paddingHorizontal: 32,
    paddingVertical: 45, 
    borderRadius: 36, 
    width: '100%', 
    alignItems: 'center', 
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 25 },
    shadowOpacity: 0.12,
    shadowRadius: 40,
    elevation: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
  },
  logo: {
    width: 180,
    height: 180,
    resizeMode: 'contain',
    marginBottom: -10,
  },
  appName: { 
    fontSize: 32, 
    fontWeight: '900', 
    fontFamily: 'Poppins_800ExtraBold',
    color: '#0F172A', 
    marginBottom: 6, 
    letterSpacing: -0.5 
  },
  subtitle: { 
    fontSize: 15, 
    color: '#64748B', 
    marginBottom: 35,
    textAlign: 'center',
    fontWeight: '500',
  },
  inputContainer: {
    width: '100%',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 18,
    paddingHorizontal: 18,
    marginBottom: 16,
    height: 60,
  },
  inputIcon: {
    marginRight: 14,
  },
  input: { 
    flex: 1, 
    fontSize: 16,
    color: '#1E293B',
    height: '100%',
    fontWeight: '500',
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
