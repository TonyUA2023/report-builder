import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Animated, Dimensions, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();
  const fadeAnim = new Animated.Value(0);
  const slideAnim = new Animated.Value(50);
  const scaleAnim = new Animated.Value(0.8);
  const progressAnim = new Animated.Value(0);

  useEffect(() => {
    // Animación de entrada
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 40,
        useNativeDriver: true,
      }),
      // Animación de la barra de progreso sin useNativeDriver
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: 2500,
        useNativeDriver: false,
      }),
    ]).start();

    // Navegar al home después de 3 segundos
    const timer = setTimeout(() => {
      router.replace('/(tabs)/');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={['#1E3A5F', '#2C3E50']}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* Logo/Icon animado */}
        <Animated.View
          style={[
            styles.logoContainer,
            {
              transform: [
                { scale: scaleAnim },
                { translateY: slideAnim }
              ],
              opacity: fadeAnim,
            },
          ]}
        >
          <View style={styles.iconContainer}>
            {/* Icono estilizado de construcción */}
            <View style={styles.buildingIcon}>
              <View style={styles.floor} />
              <View style={styles.floor} />
              <View style={styles.floor} />
              <View style={styles.crane}>
                <View style={styles.craneArm} />
                <View style={styles.craneHook} />
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Título principal */}
        <Animated.View
          style={[
            styles.titleContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.title}>REPORT BUILDER</Text>
          <View style={styles.proContainer}>
            <Text style={styles.titlePro}>PRO</Text>
            <View style={styles.proBadge} />
          </View>
        </Animated.View>

        {/* Tagline */}
        <Animated.View
          style={[
            styles.taglineContainer,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <View style={styles.taglineRow}>
            <Text style={styles.taglineText}>Inspect</Text>
            <View style={styles.dot} />
            <Text style={styles.taglineText}>Capture</Text>
            <View style={styles.dot} />
            <Text style={styles.taglineText}>Report</Text>
          </View>
        </Animated.View>

        {/* Loading indicator */}
        <Animated.View
          style={[
            styles.loadingContainer,
            { opacity: fadeAnim },
          ]}
        >
          <View style={styles.loadingBar}>
            <Animated.View
              style={[
                styles.loadingProgress,
                {
                  width: progressAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0%', '100%'],
                  }),
                },
              ]}
            />
          </View>
        </Animated.View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    width: width * 0.8,
  },
  logoContainer: {
    marginBottom: 30,
  },
  iconContainer: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buildingIcon: {
    width: 80,
    height: 100,
    position: 'relative',
  },
  floor: {
    width: '100%',
    height: 25,
    backgroundColor: '#FF6B35',
    marginBottom: 3,
    borderRadius: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  crane: {
    position: 'absolute',
    top: -30,
    right: -20,
    width: 60,
    height: 60,
  },
  craneArm: {
    width: 50,
    height: 3,
    backgroundColor: '#FFA500',
    position: 'absolute',
    top: 10,
    right: 0,
    transform: [{ rotate: '-30deg' }],
  },
  craneHook: {
    width: 2,
    height: 20,
    backgroundColor: '#FFA500',
    position: 'absolute',
    top: 5,
    right: 0,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: width < 380 ? 28 : 32,
    fontWeight: '800',
    color: '#F8F9FA',
    letterSpacing: 2,
    textAlign: 'center',
  },
  proContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  titlePro: {
    fontSize: width < 380 ? 20 : 24,
    fontWeight: '700',
    color: '#FF6B35',
    letterSpacing: 3,
  },
  proBadge: {
    width: 8,
    height: 8,
    backgroundColor: '#FFA500',
    borderRadius: 4,
    marginLeft: 5,
    marginTop: -10,
  },
  taglineContainer: {
    marginTop: 20,
    marginBottom: 40,
  },
  taglineRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  taglineText: {
    fontSize: width < 380 ? 14 : 16,
    color: '#F8F9FA',
    opacity: 0.9,
    fontWeight: '300',
    letterSpacing: 1,
  },
  dot: {
    width: 4,
    height: 4,
    backgroundColor: '#FF6B35',
    borderRadius: 2,
    marginHorizontal: 12,
  },
  loadingContainer: {
    width: '100%',
    marginTop: 40,
  },
  loadingBar: {
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  loadingProgress: {
    height: '100%',
    backgroundColor: '#FF6B35',
    borderRadius: 2,
  },
});