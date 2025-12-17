import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { colors, gradients, typography, spacing, borderRadius, shadows } from '../constants/theme';
import { scenarios } from '../data/scenarios';
import { Scenario } from '../types/game';
import { triggerLight } from '../utils/haptics';

interface ScenarioScreenProps {
  onSelectScenario: (scenario: Scenario) => void;
  onBack: () => void;
}

export const ScenarioScreen: React.FC<ScenarioScreenProps> = ({
  onSelectScenario,
  onBack,
}) => {
  const scenarioList = Object.values(scenarios);
  const scrollY = useRef(new Animated.Value(0)).current;

  const handleSelect = (scenario: Scenario) => {
    triggerLight();
    onSelectScenario(scenario);
  };

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { useNativeDriver: false }
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AnimatedBackground colors={['#0a0a0a', '#1a0a1a', '#0a0a0a']}>
        <Animated.ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          <View style={styles.header}>
            <TouchableOpacity onPress={onBack} style={styles.backButton}>
              <Text style={styles.backText}>← بازگشت</Text>
            </TouchableOpacity>
            <Text style={styles.title}>انتخاب سناریو</Text>
            <Text style={styles.subtitle}>یک سناریو را انتخاب کنید</Text>
          </View>

          <View style={styles.scenarios}>
            {scenarioList.map((scenario, index) => (
              <ScenarioCard
                key={scenario.id}
                scenario={scenario}
                onPress={() => handleSelect(scenario)}
                gradient={getGradientForIndex(index)}
                index={index}
                scrollY={scrollY}
              />
            ))}
          </View>
        </Animated.ScrollView>
      </AnimatedBackground>
    </View>
  );
};

interface ScenarioCardProps {
  scenario: Scenario;
  onPress: () => void;
  gradient: string[];
  index: number;
  scrollY: Animated.Value;
}

const ScenarioCard: React.FC<ScenarioCardProps> = ({ scenario, onPress, gradient, index, scrollY }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      tension: 100,
      friction: 8,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 100,
      friction: 8,
      useNativeDriver: true,
    }).start();
  };

  // Parallax effect
  const translateY = scrollY.interpolate({
    inputRange: [-100, 0, index * 200, (index + 1) * 200],
    outputRange: [0, 0, 0, -20],
    extrapolate: 'clamp',
  });

  return (
    <Animated.View
      style={[
        styles.cardContainer,
        {
          transform: [{ scale: scaleAnim }, { translateY }],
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
          style={styles.card}
        >
          <View style={styles.cardGlow} />
          <Text style={styles.cardTitle}>{scenario.name}</Text>
          <Text style={styles.cardDescription}>{scenario.description}</Text>
          <View style={styles.playerCounts}>
            {scenario.playerCounts.map((count) => (
              <View key={count} style={styles.countBadge}>
                <Text style={styles.countText}>{count} نفر</Text>
              </View>
            ))}
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
};

const getGradientForIndex = (index: number): string[] => {
  const allGradients = [gradients.blue, gradients.purple, gradients.pink, gradients.orange];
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
    textShadowColor: colors.neon.purple,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  subtitle: {
    fontSize: typography.sizes.body,
    fontFamily: typography.fonts.regular,
    color: colors.lightGray,
  },
  scenarios: {
    gap: spacing.md,
  },
  cardContainer: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.card.medium,
  },
  card: {
    padding: spacing.lg,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  cardGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  cardTitle: {
    fontSize: typography.sizes.h3,
    fontFamily: typography.fonts.headingBlack,
    color: colors.white,
    marginBottom: spacing.sm,
  },
  cardDescription: {
    fontSize: typography.sizes.body,
    fontFamily: typography.fonts.regular,
    color: 'rgba(255, 255, 255, 0.85)',
    marginBottom: spacing.md,
    lineHeight: typography.sizes.body * typography.lineHeights.normal,
  },
  playerCounts: {
    flexDirection: 'row',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  countBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  countText: {
    fontSize: typography.sizes.small,
    fontFamily: typography.fonts.bold,
    color: colors.white,
  },
});
