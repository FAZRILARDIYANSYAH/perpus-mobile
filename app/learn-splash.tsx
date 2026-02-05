import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { useRouter } from "expo-router";

export default function LearnSplash() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    // Animasi masuk (FIX: useNativeDriver: false agar emulator tidak blank)
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: false,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: false,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        delay: 200,
        useNativeDriver: false,
      }),
    ]).start();

    const timer = setTimeout(() => {
      router.replace("/login");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Background decoration */}
      <View style={styles.circle1} />
      <View style={styles.circle2} />
      <View style={styles.circle3} />

      {/* Content */}
      <Animated.View
        style={[
          styles.contentContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Icon/Logo placeholder */}
        <View style={styles.iconContainer}>
          <View style={styles.bookIcon}>
            <View style={styles.bookPage1} />
            <View style={styles.bookPage2} />
          </View>
        </View>

        <Text style={styles.title}>LearnSphere</Text>

        <Animated.View
          style={{
            transform: [{ translateY: slideAnim }],
            opacity: fadeAnim,
          }}
        >
          <Text style={styles.subtitle}>Digital Library</Text>
          <View style={styles.underline} />
        </Animated.View>
      </Animated.View>

      {/* Loading indicator */}
      <Animated.View style={[styles.loadingContainer, { opacity: fadeAnim }]}>
        <View style={styles.loadingDot} />
        <View style={[styles.loadingDot, styles.loadingDotDelay1]} />
        <View style={[styles.loadingDot, styles.loadingDotDelay2]} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#eff6ff",
    position: "relative",
    overflow: "hidden",
  },

  // Background decorations
  circle1: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: "#dbeafe",
    top: -100,
    right: -100,
    opacity: 0.5,
  },
  circle2: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#bfdbfe",
    bottom: -50,
    left: -50,
    opacity: 0.4,
  },
  circle3: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#93c5fd",
    top: "50%",
    right: -75,
    opacity: 0.3,
  },

  contentContainer: {
    alignItems: "center",
    zIndex: 1,
  },

  // Book icon
  iconContainer: {
    marginBottom: 30,
  },
  bookIcon: {
    width: 80,
    height: 70,
    backgroundColor: "#2563eb",
    borderRadius: 8,
    position: "relative",
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  bookPage1: {
    position: "absolute",
    width: 36,
    height: 60,
    backgroundColor: "#fff",
    borderRadius: 4,
    top: 5,
    left: 8,
    opacity: 0.9,
  },
  bookPage2: {
    position: "absolute",
    width: 36,
    height: 60,
    backgroundColor: "#f8fafc",
    borderRadius: 4,
    top: 5,
    right: 8,
    opacity: 0.8,
  },

  title: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#2563eb",
    letterSpacing: -1,
    textShadowColor: "rgba(37, 99, 235, 0.1)",
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
  },
  subtitle: {
    fontSize: 20,
    marginTop: 12,
    color: "#1e40af",
    fontWeight: "500",
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  underline: {
    width: 60,
    height: 3,
    backgroundColor: "#2563eb",
    marginTop: 8,
    borderRadius: 2,
    alignSelf: "center",
  },

  // Loading indicator
  loadingContainer: {
    position: "absolute",
    bottom: 80,
    flexDirection: "row",
    gap: 8,
  },
  loadingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#2563eb",
  },
  loadingDotDelay1: {
    opacity: 0.7,
  },
  loadingDotDelay2: {
    opacity: 0.4,
  },
});
