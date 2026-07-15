import React, { useEffect, useRef } from "react";
import { Animated } from "react-native";
import { IMAGES } from "../../constants/images";

export default function Logo({ size = 110, icon = false }) {
  const scale = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.02,
        duration: 180,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1.0,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scale]);

  return (
    <Animated.Image
      source={icon ? IMAGES.icon : IMAGES.logo}
      resizeMode="contain"
      style={{
        width: size,
        height: size,
        alignSelf: "center",
        transform: [{ scale }],
      }}
    />
  );
}
