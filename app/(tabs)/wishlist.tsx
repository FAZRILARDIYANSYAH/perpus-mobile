import React, { useState } from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Text, Surface } from "react-native-paper";
import { Heart, BookOpen, Star } from "lucide-react-native";
import BottomNavBar from "@/app/component/sidebar";
import { LinearGradient } from "expo-linear-gradient";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState([
    { id: 1, judul: "5 CM", penulis: "Fazril", rating: 4.5, color: "#f59e0b" },
    { id: 2, judul: "Ayat Ayat Cinta", penulis: "Habiburrahman", rating: 4.8, color: "#ec4899" },
  ]);

  return (
    <View style={{ flex: 1, backgroundColor: "#f8fafc" }}>
      <LinearGradient
        colors={["#2563eb", "#1d4ed8"]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Wishlist ❤️</Text>
        <Text style={styles.headerSubtitle}>Buku favoritmu tersimpan disini</Text>
      </LinearGradient>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {wishlist.map((book) => (
          <Surface key={book.id} style={styles.card} elevation={5}>
            <LinearGradient
              colors={[book.color + "30", book.color + "10"]}
              style={styles.iconBox}
            >
              <BookOpen size={38} color={book.color} />
            </LinearGradient>

            <View style={{ flex: 1 }}>
              <Text style={styles.bookTitle}>{book.judul}</Text>
              <Text style={styles.bookAuthor}>by {book.penulis}</Text>

              <View style={styles.ratingRow}>
                <Star size={16} color="#f59e0b" fill="#f59e0b" />
                <Text style={styles.ratingText}>{book.rating}</Text>
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() =>
                setWishlist((prev) => prev.filter((b) => b.id !== book.id))
              }
            >
              <Heart size={28} color="#ef4444" fill="#ef4444" />
            </TouchableOpacity>
          </Surface>
        ))}

        {wishlist.length === 0 && (
          <View style={styles.emptyContainer}>
            <Heart size={70} color="#9ca3af" />
            <Text style={styles.emptyTitle}>Kosong...</Text>
            <Text style={styles.emptyText}>Belum ada buku di wishlist</Text>
          </View>
        )}
      </ScrollView>

      <BottomNavBar />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 60,
    paddingBottom: 28,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
  },
  headerSubtitle: {
    color: "#dbeafe",
    marginTop: 4,
    fontSize: 14,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 18,
    padding: 18,
    borderRadius: 18,
    alignItems: "center",
    gap: 14,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  iconBox: {
    width: 70,
    height: 70,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  bookTitle: {
    fontWeight: "700",
    fontSize: 17,
    color: "#1f2937",
  },
  bookAuthor: {
    color: "#6b7280",
    fontSize: 13,
    marginTop: 3,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    gap: 4,
  },
  ratingText: {
    color: "#f59e0b",
    fontWeight: "600",
    fontSize: 14,
  },
  emptyContainer: {
    marginTop: 90,
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#4b5563",
    marginTop: 12,
  },
  emptyText: {
    color: "#6b7280",
    marginTop: 4,
    fontSize: 14,
  },
});
