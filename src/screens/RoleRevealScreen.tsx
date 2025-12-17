import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { RoleCard } from '../components/RoleCard';
import { GradientButton } from '../components/GradientButton';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { ConfettiEffect } from '../components/ConfettiEffect';
import { colors, gradients, typography, spacing, borderRadius } from '../constants/theme';
import { Role } from '../types/game';
import { triggerSuccess } from '../utils/haptics';

interface RoleRevealScreenProps {
  roles: Role[];
  onRestart: () => void;
  onBackToMenu: () => void;
}

export const RoleRevealScreen: React.FC<RoleRevealScreenProps> = ({
  roles,
  onRestart,
  onBackToMenu,
}) => {
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [allRevealed, setAllRevealed] = useState(false);
  const [currentRoleRevealed, setCurrentRoleRevealed] = useState(false);
  const progressAnim = useRef(new Animated.Value(0)).current;
  const completedScale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: (currentPlayerIndex + 1) / roles.length,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [currentPlayerIndex, roles.length]);

  const handleRoleReveal = () => {
    setCurrentRoleRevealed(true);
  };

  const handleNext = () => {
    if (currentPlayerIndex < roles.length - 1) {
      setCurrentPlayerIndex(currentPlayerIndex + 1);
      setCurrentRoleRevealed(false);
    } else {
      setAllRevealed(true);
      triggerSuccess();
      Animated.spring(completedScale, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }).start();
    }
  };

  const handleRestart = () => {
    setCurrentPlayerIndex(0);
    setAllRevealed(false);
    setCurrentRoleRevealed(false);
    progressAnim.setValue(0);
    completedScale.setValue(0);
    onRestart();
  };

  if (allRevealed) {
    return (
      <View style={styles.container}>
        <StatusBar style="light" />
        <AnimatedBackground colors={['#0a0a0a', '#1a0a1a', '#0a0a0a']}>
          <ConfettiEffect />
          <Animated.View
            style={[
              styles.completedContainer,
              {
                transform: [{ scale: completedScale }],
              },
            ]}
          >
            <View style={styles.completedContent}>
              <Text style={styles.completedEmoji}>🎉</Text>
              <Text style={styles.completedTitle}>بازی شروع شد!</Text>
              <Text style={styles.completedText}>
                همه بازیکنان نقش خود را دیدند
              </Text>
            </View>

            <View style={styles.buttonGroup}>
              <GradientButton
                title="بازی جدید"
                onPress={handleRestart}
                colors={gradients.blue}
                style={styles.button}
              />
              <GradientButton
                title="بازگشت به منو"
                onPress={onBackToMenu}
                colors={gradients.purple}
                style={styles.button}
              />
            </View>
          </Animated.View>
        </AnimatedBackground>
      </View>
    );
  }

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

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
            <Text style={styles.progress}>
              {currentPlayerIndex + 1} از {roles.length}
            </Text>
            <View style={styles.progressBarContainer}>
              <Animated.View
                style={[
                  styles.progressBar,
                  {
                    width: progressWidth,
                  },
                ]}
              />
            </View>
          </View>

          <RoleCard
            key={currentPlayerIndex}
            role={roles[currentPlayerIndex]}
            playerNumber={currentPlayerIndex + 1}
            onReveal={handleRoleReveal}
          />
        </ScrollView>

        <View style={styles.buttonContainer}>
          <GradientButton
            title={
              currentPlayerIndex < roles.length - 1
                ? 'بازیکن بعدی'
                : 'اتمام توزیع'
            }
            onPress={handleNext}
            colors={gradients.blue}
            style={styles.button}
            disabled={!currentRoleRevealed}
          />
        </View>
      </AnimatedBackground>
    </View>
  );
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
    paddingBottom: 120,
    flexGrow: 1,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  progress: {
    fontSize: typography.sizes.h5,
    fontFamily: typography.fonts.bold,
    color: colors.neon.blue,
    marginBottom: spacing.md,
  },
  progressBarContainer: {
    width: '100%',
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: borderRadius.sm,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: colors.neon.blue,
    borderRadius: borderRadius.sm,
    shadowColor: colors.neon.blue,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
  },
  buttonContainer: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  button: {
    width: '100%',
  },
  completedContainer: {
    flex: 1,
    justifyContent: 'space-between',
    padding: spacing.xl,
    paddingTop: 80,
    paddingBottom: 60,
  },
  completedContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.lg,
  },
  completedEmoji: {
    fontSize: 120,
  },
  completedTitle: {
    fontSize: typography.sizes.h2,
    fontFamily: typography.fonts.headingBlack,
    color: colors.white,
    textAlign: 'center',
    textShadowColor: colors.neon.green,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  completedText: {
    fontSize: typography.sizes.body,
    fontFamily: typography.fonts.regular,
    color: colors.lightGray,
    textAlign: 'center',
  },
  buttonGroup: {
    gap: spacing.md,
  },
});
