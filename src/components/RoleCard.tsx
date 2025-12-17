import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Role } from '../types/game';
import { colors, gradients, typography, shadows, borderRadius } from '../constants/theme';
import { triggerMedium } from '../utils/haptics';
import { RoleIcon } from './RoleIcon';

interface RoleCardProps {
  role: Role;
  playerNumber: number;
  onReveal?: () => void;
}

export const RoleCard: React.FC<RoleCardProps> = ({ role, playerNumber, onReveal }) => {
  const [revealed, setRevealed] = useState(false);
  const flipAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  const handleReveal = () => {
    triggerMedium();
    setRevealed(true);

    // 3D Flip animation
    Animated.sequence([
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 1.05,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(flipAnim, {
          toValue: 0.5,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(flipAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // Glow animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();

    onReveal?.();
  };

  const teamColor = role.team === 'مافیا' ? gradients.mafia : gradients.citizen;
  const teamShadow = role.team === 'مافیا' ? shadows.glow.mafia : shadows.glow.citizen;

  const frontOpacity = flipAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 0, 0],
  });

  const backOpacity = flipAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0, 1],
  });

  const frontRotation = flipAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['0deg', '90deg', '180deg'],
  });

  const backRotation = flipAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['180deg', '270deg', '360deg'],
  });

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.8],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.cardWrapper,
          {
            transform: [{ scale: scaleAnim }],
          },
          revealed && teamShadow,
        ]}
      >
        {/* Front side */}
        <Animated.View
          style={[
            styles.cardSide,
            {
              opacity: frontOpacity,
              transform: [{ rotateY: frontRotation }],
            },
          ]}
          pointerEvents={revealed ? 'none' : 'auto'}
        >
          <TouchableOpacity
            onPress={handleReveal}
            activeOpacity={0.9}
            style={styles.touchableArea}
          >
            <LinearGradient
              colors={['#2a2a2a', '#1a1a1a']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.card}
            >
              <View style={styles.content}>
                <Text style={styles.playerNumber}>بازیکن {playerNumber}</Text>
                <View style={styles.hiddenState}>
                  <Text style={styles.tapText}>ضربه بزنید برای نمایش نقش</Text>
                  <Animated.Text
                    style={[
                      styles.icon,
                      {
                        transform: [
                          {
                            translateY: flipAnim.interpolate({
                              inputRange: [0, 1],
                              outputRange: [0, -10],
                            }),
                          },
                        ],
                      },
                    ]}
                  >
                    👆
                  </Animated.Text>
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* Back side */}
        <Animated.View
          style={[
            styles.cardSide,
            styles.cardBack,
            {
              opacity: backOpacity,
              transform: [{ rotateY: backRotation }],
            },
          ]}
          pointerEvents={revealed ? 'auto' : 'none'}
        >
          <LinearGradient
            colors={teamColor}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.card}
          >
            <Animated.View style={[styles.glowOverlay, { opacity: glowOpacity }]} />
            <View style={styles.content}>
              <Text style={styles.playerNumber}>بازیکن {playerNumber}</Text>
              <View style={styles.revealedState}>
                <Animated.View style={[styles.imageContainer, { opacity: glowOpacity }]}>
                  <RoleIcon 
                    roleName={role.name} 
                    size={160} 
                    color={role.team === 'مافیا' ? '#ff3366' : '#00ffff'}
                  />
                </Animated.View>
                <Text style={styles.roleName}>{role.name}</Text>
                <View style={styles.teamBadge}>
                  <Text style={styles.teamText}>{role.team}</Text>
                </View>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  cardWrapper: {
    borderRadius: borderRadius.lg,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.5,
        shadowRadius: 16,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  cardSide: {
    position: 'absolute',
    width: '100%',
    backfaceVisibility: 'hidden',
  },
  touchableArea: {
    width: '100%',
  },
  cardBack: {
    top: 0,
  },
  card: {
    padding: 32,
    minHeight: 500,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  content: {
    alignItems: 'center',
    width: '100%',
  },
  playerNumber: {
    fontSize: typography.sizes.h5,
    fontFamily: typography.fonts.bold,
    color: colors.white,
    marginBottom: 24,
    opacity: 0.9,
  },
  hiddenState: {
    alignItems: 'center',
    gap: 16,
  },
  tapText: {
    fontSize: typography.sizes.body,
    fontFamily: typography.fonts.regular,
    color: colors.gray,
    textAlign: 'center',
  },
  icon: {
    fontSize: 48,
  },
  revealedState: {
    alignItems: 'center',
    gap: 20,
    width: '100%',
  },
  imageContainer: {
    width: 180,
    height: 180,
    borderRadius: borderRadius.xl,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#fff',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  roleName: {
    fontSize: typography.sizes.h2,
    fontFamily: typography.fonts.headingBlack,
    color: '#FFFFFF',
    textAlign: 'center',
    ...Platform.select({
      ios: {
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 8,
      },
    }),
  },
  teamBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: borderRadius.md,
    marginTop: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  teamText: {
    fontSize: typography.sizes.h5,
    fontFamily: typography.fonts.bold,
    color: '#FFFFFF',
  },
  glowOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
});
