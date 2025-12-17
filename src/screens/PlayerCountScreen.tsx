import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { colors, gradients, typography, spacing, borderRadius, shadows, animations } from '../constants/theme';
import { Scenario } from '../types/game';
import { triggerLight } from '../utils/haptics';

interface PlayerCountScreenProps {
  scenario: Scenario;
  onSelectPlayerCount: (count: number) => void;
  onBack: () => void;
}

export const PlayerCountScreen: React.FC<PlayerCountScreenProps> = ({
  scenario,
  onSelectPlayerCount,
  onBack,
}) => {
  const handleSelect = (count: number) => {
    triggerLight();
    onSelectPlayerCount(count);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AnimatedBackground colors={['#0a0a0a', '#1a0a1a', '#0a0a0a']}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <TouchableOpacity onPress={onBack} style={styles.backButton}>
              <Text style={styles.backText}>← بازگشت</Text>
            </TouchableOpacity>
            <Text style={styles.title}>تعداد بازیکنان</Text>
            <Text style={styles.subtitle}>سناریو: {scenario.name}</Text>
          </View>

          <View style={styles.counts}>
            {scenario.playerCounts.map((count, index) => (
              <PlayerCountCard
                key={count}
                count={count}
                index={index}
                onPress={() => handleSelect(count)}
              />
            ))}
          </View>
        </ScrollView>
      </AnimatedBackground>
    </View>
  );
};

interface PlayerCountCardProps {
  count: number;
  index: number;
  onPress: () => void;
}

const PlayerCountCard: React.FC<PlayerCountCardProps> = ({ count, index, onPress }) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const pressAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(index * 100),
      Animated.spring(scaleAnim, {
        toValue: 1,
        ...animations.spring.bouncy,
        useNativeDriver: true,
      }),
    ]).start();
  }, [index]);

  const handlePressIn = () => {
    Animated.parallel([
      Animated.spring(pressAnim, {
        toValue: 0.95,
        ...animations.spring.snappy,
        useNativeDriver: true,
      }),
      Animated.timing(glowAnim, {
        toValue: 1,
        duration: animations.timing.fast,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(pressAnim, {
        toValue: 1,
        ...animations.spring.bouncy,
        useNativeDriver: true,
      }),
      Animated.timing(glowAnim, {
        toValue: 0,
        duration: animations.timing.normal,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const gradient = getGradientForIndex(index);

  return (
    <Animated.View
      style={[
        styles.countCard,
        {
          transform: [
            { scale: Animated.multiply(scaleAnim, pressAnim) },
          ],
        },
      ]}
    >
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={1}
      >
        <LinearGradient
          colors={gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        >
          <Animated.View
            style={[
              styles.glowOverlay,
              {
                opacity: glowAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 0.3],
                }),
              },
            ]}
          />
          <Text style={styles.countNumber}>{count}</Text>
          <Text style={styles.countLabel}>بازیکن</Text>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
};

const getGradientForIndex = (index: number): string[] => {
  const allGradients = [gradients.blue, gradients.purple, gradients.pink, gradients.greenBlue];
  return allGradients[index % allGradients.length];
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    paddingTop: 60,
    paddingBottom: spacing.xl,
  },
  header: {
    marginBottom: spacing.xl,
  },
  backButton: {
    marginBottom: spacing.md,
  },
  backText: {
    fontSize: typography.sizes.body,
    fontFamily: typography.fonts.bold,
    color: colors.neon.blue,
  },
  title: {
    fontSize: typography.sizes.h1,
    fontFamily: typography.fonts.headingBlack,
    color: colors.white,
    marginBottom: spacing.sm,
    textShadowColor: colors.neon.cyan,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  subtitle: {
    fontSize: typography.sizes.body,
    fontFamily: typography.fonts.regular,
    color: colors.lightGray,
  },
  counts: {
    gap: spacing.md,
  },
  countCard: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.card.large,
  },
  gradient: {
    padding: spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    overflow: 'hidden',
  },
  glowOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  countNumber: {
    fontSize: 80,
    fontFamily: typography.fonts.headingBlack,
    color: colors.white,
    marginBottom: spacing.sm,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
  },
  countLabel: {
    fontSize: typography.sizes.h4,
    fontFamily: typography.fonts.bold,
    color: colors.white,
  },
});
