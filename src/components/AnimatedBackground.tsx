import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

interface AnimatedBackgroundProps {
  colors?: string[];
  children?: React.ReactNode;
}

export const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({
  colors = ['#0a0a0a', '#1a0a1a', '#0a0a0a'],
  children,
}) => {
  const animValue1 = useRef(new Animated.Value(0)).current;
  const animValue2 = useRef(new Animated.Value(0)).current;
  const animValue3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation1 = Animated.loop(
      Animated.sequence([
        Animated.timing(animValue1, {
          toValue: 1,
          duration: 8000,
          useNativeDriver: true,
        }),
        Animated.timing(animValue1, {
          toValue: 0,
          duration: 8000,
          useNativeDriver: true,
        }),
      ])
    );

    const animation2 = Animated.loop(
      Animated.sequence([
        Animated.timing(animValue2, {
          toValue: 1,
          duration: 6000,
          useNativeDriver: true,
        }),
        Animated.timing(animValue2, {
          toValue: 0,
          duration: 6000,
          useNativeDriver: true,
        }),
      ])
    );

    const animation3 = Animated.loop(
      Animated.sequence([
        Animated.timing(animValue3, {
          toValue: 1,
          duration: 10000,
          useNativeDriver: true,
        }),
        Animated.timing(animValue3, {
          toValue: 0,
          duration: 10000,
          useNativeDriver: true,
        }),
      ])
    );

    animation1.start();
    animation2.start();
    animation3.start();

    return () => {
      animation1.stop();
      animation2.stop();
      animation3.stop();
    };
  }, []);

  const translateX1 = animValue1.interpolate({
    inputRange: [0, 1],
    outputRange: [-width * 0.3, width * 0.3],
  });

  const translateY1 = animValue1.interpolate({
    inputRange: [0, 1],
    outputRange: [-height * 0.2, height * 0.2],
  });

  const translateX2 = animValue2.interpolate({
    inputRange: [0, 1],
    outputRange: [width * 0.2, -width * 0.2],
  });

  const translateY2 = animValue2.interpolate({
    inputRange: [0, 1],
    outputRange: [height * 0.1, -height * 0.1],
  });

  const scale3 = animValue3.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 1.3, 1],
  });

  return (
    <View style={styles.container}>
      <LinearGradient colors={colors} style={StyleSheet.absoluteFill} />
      
      {/* Floating orbs for ambient animation */}
      <Animated.View
        style={[
          styles.orb,
          styles.orb1,
          {
            transform: [{ translateX: translateX1 }, { translateY: translateY1 }],
          },
        ]}
      />
      
      <Animated.View
        style={[
          styles.orb,
          styles.orb2,
          {
            transform: [{ translateX: translateX2 }, { translateY: translateY2 }],
          },
        ]}
      />
      
      <Animated.View
        style={[
          styles.orb,
          styles.orb3,
          {
            transform: [{ scale: scale3 }],
          },
        ]}
      />
      
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  orb: {
    position: 'absolute',
    borderRadius: 9999,
    opacity: 0.15,
  },
  orb1: {
    width: 400,
    height: 400,
    top: -100,
    left: -100,
    backgroundColor: '#00d4ff',
  },
  orb2: {
    width: 350,
    height: 350,
    bottom: -100,
    right: -100,
    backgroundColor: '#b300ff',
  },
  orb3: {
    width: 300,
    height: 300,
    top: '40%',
    left: '50%',
    marginLeft: -150,
    marginTop: -150,
    backgroundColor: '#ff00ea',
  },
});

