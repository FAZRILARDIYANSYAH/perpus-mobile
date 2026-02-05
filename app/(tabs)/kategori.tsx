import React from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Text, Surface } from "react-native-paper";
import { BookOpen, ChevronRight, Sparkles } from "lucide-react-native";
import BottomNavBar from "@/app/component/sidebar";
import { LinearGradient } from "expo-linear-gradient";

export default function KategoriPage() {
  const categories = [
    { id: 1, name: "Petualangan", color: "#3b82f6", icon: "🗺️", count: "248 buku" },
    { id: 2, name: "Romance", color: "#ec4899", icon: "💕", count: "312 buku" },
    { id: 3, name: "Finance", color: "#10b981", icon: "💰", count: "156 buku" },
    { id: 4, name: "Self Development", color: "#8b5cf6", icon: "🚀", count: "189 buku" },
    { id: 5, name: "Sejarah", color: "#f59e0b", icon: "📜", count: "124 buku" },
    { id: 6, name: "Teknologi", color: "#06b6d4", icon: "💻", count: "267 buku" },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#f1f5f9" }}>
      <LinearGradient 
        colors={["#1e40af", "#3b82f6", "#60a5fa"]} 
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <Text style={styles.headerTitle}>Kategori Buku</Text>
            <View style={styles.sparkleIcon}>
              <Sparkles size={20} color="#fbbf24" fill="#fbbf24" />
            </View>
          </View>
          <Text style={styles.headerSubtitle}>
            Jelajahi ribuan buku dari berbagai genre pilihan
          </Text>
        </View>
      </LinearGradient>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {categories.map((cat, index) => (
            <TouchableOpacity 
              key={cat.id} 
              activeOpacity={0.7}
              style={styles.cardWrapper}
            >
              <Surface style={styles.card} elevation={3}>
                <LinearGradient
                  colors={[cat.color + "15", cat.color + "08"]}
                  style={styles.cardGradient}
                >
                  <View style={styles.cardContent}>
                    <View style={[styles.iconBox, { backgroundColor: cat.color + "20" }]}>
                      <Text style={styles.emoji}>{cat.icon}</Text>
                    </View>
                    
                    <View style={styles.textContent}>
                      <Text style={styles.categoryText}>{cat.name}</Text>
                      <Text style={styles.countText}>{cat.count}</Text>
                    </View>

                    <View style={[styles.arrowBox, { backgroundColor: cat.color }]}>
                      <ChevronRight size={18} color="#fff" strokeWidth={3} />
                    </View>
                  </View>
                </LinearGradient>

                {/* Decorative corner accent */}
                <View style={[styles.cornerAccent, { backgroundColor: cat.color }]} />
              </Surface>
            </TouchableOpacity>
          ))}
        </View>

        {/* Bottom info card */}
        <Surface style={styles.infoCard} elevation={2}>
          <LinearGradient
            colors={["#f8fafc", "#e2e8f0"]}
            style={styles.infoCardGradient}
          >
            <BookOpen size={24} color="#64748b" />
            <Text style={styles.infoText}>
              Tidak menemukan kategori yang kamu cari? 
              <Text style={styles.infoLink}> Beri tahu kami!</Text>
            </Text>
          </LinearGradient>
        </Surface>
      </ScrollView>

      <BottomNavBar />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 60,
    paddingBottom: 32,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: "#1e40af",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  headerContent: {
    gap: 8,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  sparkleIcon: {
    marginTop: 2,
  },
  headerSubtitle: {
    color: "#dbeafe",
    fontSize: 15,
    lineHeight: 20,
    opacity: 0.95,
  },
  scrollContent: {
    paddingBottom: 100,
    paddingTop: 20,
  },
  grid: {
    paddingHorizontal: 20,
    gap: 14,
  },
  cardWrapper: {
    marginBottom: 2,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
  },
  cardGradient: {
    padding: 18,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  iconBox: {
    width: 64,
    height: 64,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  emoji: {
    fontSize: 32,
  },
  textContent: {
    flex: 1,
    gap: 4,
  },
  categoryText: {
    fontWeight: "700",
    color: "#0f172a",
    fontSize: 17,
    letterSpacing: 0.3,
  },
  countText: {
    color: "#64748b",
    fontSize: 13,
    fontWeight: "500",
  },
  arrowBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cornerAccent: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 50,
    height: 50,
    opacity: 0.1,
    borderTopRightRadius: 20,
  },
  infoCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 24,
    borderRadius: 16,
    overflow: "hidden",
  },
  infoCardGradient: {
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  infoText: {
    flex: 1,
    color: "#475569",
    fontSize: 14,
    lineHeight: 20,
  },
  infoLink: {
    color: "#3b82f6",
    fontWeight: "600",
  },
});