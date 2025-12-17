import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { GradientButton } from '../components/GradientButton';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { colors, gradients, typography, spacing, borderRadius, animations } from '../constants/theme';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const emojiScale = useRef(new Animated.Value(0)).current;
  const featureAnims = useRef([
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
  ]).current;

  useEffect(() => {
    // Main content animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: animations.timing.slow,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        ...animations.spring.gentle,
        useNativeDriver: true,
      }),
    ]).start();

    // Emoji bounce animation
    Animated.sequence([
      Animated.delay(200),
      Animated.spring(emojiScale, {
        toValue: 1,
        ...animations.spring.bouncy,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Continuous subtle bounce
      Animated.loop(
        Animated.sequence([
          Animated.timing(emojiScale, {
            toValue: 1.1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(emojiScale, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    });

    // Staggered feature animations
    Animated.stagger(
      150,
      featureAnims.map((anim) =>
        Animated.spring(anim, {
          toValue: 1,
          ...animations.spring.gentle,
          useNativeDriver: true,
        })
      )
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AnimatedBackground colors={['#0a0a0a', '#1a0a1a', '#0a0a0a']}>
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.header}>
            <Animated.Text
              style={[
                styles.emoji,
                {
                  transform: [{ scale: emojiScale }],
                },
              ]}
            >
              🎭
            </Animated.Text>
            <Text style={styles.title}>مافیا</Text>
            <Text style={styles.subtitle}>توزیع نقش</Text>
          </View>

          <View style={styles.features}>
            <FeatureItem icon="🎲" text="توزیع تصادفی نقش‌ها" animValue={featureAnims[0]} />
            <FeatureItem icon="🎯" text="۴ سناریو مختلف" animValue={featureAnims[1]} />
            <FeatureItem icon="👥" text="۱۰ تا ۱۳ بازیکن" animValue={featureAnims[2]} />
          </View>

          <View style={styles.buttonContainer}>
            <GradientButton
              title="شروع بازی"
              onPress={onStart}
              colors={gradients.blue}
              style={styles.button}
              pulse={true}
            />
          </View>
        </Animated.View>
      </AnimatedBackground>
    </View>
  );
};

interface FeatureItemProps {
  icon: string;
  text: string;
  animValue: Animated.Value;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ icon, text, animValue }) => {
  const translateX = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [50, 0],
  });

  return (
    <Animated.View
      style={[
        styles.featureItem,
        {
          opacity: animValue,
          transform: [{ translateX }],
        },
      ]}
    >
      <Text style={styles.featureIcon}>{icon}</Text>
      <Text style={styles.featureText}>{text}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.xl,
    paddingTop: 80,
    paddingBottom: 60,
  },
  header: {
    alignItems: 'center',
    gap: spacing.md,
  },
  emoji: {
    fontSize: 90,
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: typography.sizes.hero,
    fontFamily: typography.fonts.headingBlack,
    color: colors.white,
    textShadowColor: colors.neon.blue,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 25,
  },
  subtitle: {
    fontSize: typography.sizes.h4,
    fontFamily: typography.fonts.bold,
    color: colors.lightGray,
  },
  features: {
    gap: spacing.md,
    width: '100%',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    gap: spacing.md,
    shadowColor: colors.neon.blue,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  featureIcon: {
    fontSize: 36,
  },
  featureText: {
    fontSize: typography.sizes.body,
    fontFamily: typography.fonts.bold,
    color: colors.white,
    flex: 1,
  },
  buttonContainer: {
    width: '100%',
  },
  button: {
    width: '100%',
  },
});
