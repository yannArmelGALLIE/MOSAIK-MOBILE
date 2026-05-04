import { useEffect, useRef } from 'react';
import {
  View,
  Image,
  StyleSheet,
  Animated,
  Dimensions,
  Text,
} from 'react-native';

const { width, height } = Dimensions.get('window');

type Props = {
  onFinish: () => void;
};

export default function AnimatedSplash({ onFinish }: Props) {
  const logoScale   = useRef(new Animated.Value(0.25)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoY       = useRef(new Animated.Value(50)).current;
  const tagOpacity  = useRef(new Animated.Value(0)).current;
  const tagY        = useRef(new Animated.Value(20)).current;
  const barOpacity  = useRef(new Animated.Value(0)).current;
  const barWidth    = useRef(new Animated.Value(0)).current;
  const screenFade  = useRef(new Animated.Value(1)).current;
  const pulse       = useRef(new Animated.Value(1)).current;

  const startPulse = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.04, duration: 800, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1,    duration: 800, useNativeDriver: true }),
      ])
    ).start();
  };

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(logoScale, { toValue: 1, tension: 55, friction: 9, useNativeDriver: true }),
        Animated.timing(logoOpacity, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(logoY,       { toValue: 0, duration: 700, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(tagOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(tagY,       { toValue: 0, duration: 500, useNativeDriver: true }),
      ]),
      Animated.timing(barOpacity, { toValue: 1, duration: 300, useNativeDriver: false }),
      Animated.timing(barWidth, { toValue: width * 0.6, duration: 1400, useNativeDriver: false }),
      Animated.delay(200),
      Animated.timing(screenFade, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start(() => onFinish());

    setTimeout(startPulse, 700);
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: screenFade }]}>
      <View style={styles.blobTop} />
      <View style={styles.blobBottom} />

      <Animated.View
        style={[
          styles.logoBox,
          {
            opacity: logoOpacity,
            transform: [
              { scale: Animated.multiply(logoScale, pulse) },
              { translateY: logoY },
            ],
          },
        ]}
      >
        <Image
          source={require('../../../assets/img/Logo.jpg')}
          style={styles.logo}
          resizeMode="contain"
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.tagBox,
          { opacity: tagOpacity, transform: [{ translateY: tagY }] },
        ]}
      >
        <Text style={styles.tagline}>Détecter aujourd'hui, protéger demain.</Text>
        <View style={styles.pillsRow}>
          {['IA', 'Agriculture', 'Durabilité', 'Impact'].map((p, i) => (
            <View key={i} style={[styles.pill, { borderColor: i === 1 ? '#E8621A' : '#2D9348' }]}>
              <Text style={[styles.pillText, { color: i === 1 ? '#E8621A' : '#2D9348' }]}>{p}</Text>
            </View>
          ))}
        </View>
      </Animated.View>

      <Animated.View style={[styles.barWrapper, { opacity: barOpacity }]}>
        <View style={styles.barTrack}>
          <Animated.View style={[styles.barFill, { width: barWidth }]} />
        </View>
        <Text style={styles.barLabel}>Initialisation...</Text>
      </Animated.View>

      <Animated.View style={[styles.footer, { opacity: barOpacity }]}>
        <View style={styles.footerLine}>
          <View style={[styles.lineDot, { backgroundColor: '#1B6B2F' }]} />
          <View style={[styles.lineDot, { backgroundColor: '#E8621A' }]} />
          <View style={[styles.lineDot, { backgroundColor: '#F5A623' }]} />
        </View>
        <Text style={styles.footerText}>AgriPulse Hackathon 2026  ·  AIA-CI  ·  ENSA</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  blobTop:     { position: 'absolute', top: -height * 0.15, right: -width * 0.2, width: width * 0.9, height: width * 0.9, borderRadius: width * 0.45, backgroundColor: '#2D934808' },
  blobBottom:  { position: 'absolute', bottom: -height * 0.08, left: -width * 0.15, width: width * 0.7, height: width * 0.7, borderRadius: width * 0.35, backgroundColor: '#E8621A06' },
  logoBox:     { alignItems: 'center', justifyContent: 'center', marginBottom: 16, shadowColor: '#1B6B2F', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.12, shadowRadius: 24, elevation: 8 },
  logo:        { width: width * 0.74, height: width * 0.74 },
  tagBox:      { alignItems: 'center', marginBottom: 48, paddingHorizontal: 24 },
  tagline:     { fontSize: 14, color: '#1B6B2F', fontWeight: '700', textAlign: 'center', letterSpacing: 0.3, marginBottom: 14 },
  pillsRow:    { flexDirection: 'row', gap: 8, flexWrap: 'wrap', justifyContent: 'center' },
  pill:        { borderWidth: 1, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 },
  pillText:    { fontSize: 11, fontWeight: '700', letterSpacing: 0.3 },
  barWrapper:  { position: 'absolute', bottom: height * 0.16, alignItems: 'center', gap: 10 },
  barTrack:    { width: width * 0.6, height: 3, backgroundColor: '#EEEEEE', borderRadius: 999, overflow: 'hidden' },
  barFill:     { height: '100%', borderRadius: 999, backgroundColor: '#2D9348' },
  barLabel:    { fontSize: 11, color: '#BBBBBB', letterSpacing: 0.5 },
  footer:      { position: 'absolute', bottom: height * 0.05, alignItems: 'center', gap: 7 },
  footerLine:  { flexDirection: 'row', gap: 5 },
  lineDot:     { width: 6, height: 6, borderRadius: 3 },
  footerText:  { fontSize: 10, color: '#CCCCCC', letterSpacing: 0.4 },
});