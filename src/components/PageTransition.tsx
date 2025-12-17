import React, { useEffect, useRef } from 'react';
import { Animated, ViewStyle } from 'react-native';

type TransitionType = 'fade' | 'slide' | 'scale' | 'slideScale';

interface PageTransitionProps {
  children: React.ReactNode;
  type?: TransitionType;
  duration?: number;
  style?: ViewStyle;
}

export const PageTransition: React.FC<PageTransitionProps> = ({
  children,
  type = 'slideScale',
  duration = 400,
  style,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    const animations: Animated.CompositeAnimation[] = [];

    if (type === 'fade' || type === 'slide' || type === 'scale' || type === 'slideScale') {
      animations.push(
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration,
          useNativeDriver: true,
        })
      );
    }

    if (type === 'slide' || type === 'slideScale') {
      animations.push(
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 50,
          friction: 8,
          useNativeDriver: true,
        })
      );
    }

    if (type === 'scale' || type === 'slideScale') {
      animations.push(
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        })
      );
    }

    Animated.parallel(animations).start();
  }, [type, duration]);

  const getTransform = () => {
    const transforms: any[] = [];

    if (type === 'slide' || type === 'slideScale') {
      transforms.push({ translateY: slideAnim });
    }

    if (type === 'scale' || type === 'slideScale') {
      transforms.push({ scale: scaleAnim });
    }

    return transforms;
  };

  return (
    <Animated.View
      style={[
        {
          flex: 1,
          opacity: fadeAnim,
          transform: getTransform(),
        },
        style,
      ]}
    >
      {children}
    </Animated.View>
  );
};

