import React, { useState } from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity, Image } from "react-native";
import { Text, Surface, TextInput, Button, Chip, Badge } from "react-native-paper";
import { useRouter } from "expo-router";
import { Search, Heart, BookOpen, Sparkles, ChevronRight, Bell, User, TrendingUp, Star } from "lucide-react-native";
import BottomNavBar from "@/app/component/sidebar";
import { LinearGradient } from 'expo-linear-gradient';

export default function Koleksi() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [showAllBooks, setShowAllBooks] = useState(false);
  const [wishlist, setWishlist] = useState<number[]>([]);

  const books = [
    { id: 1, judul: "5 CM", penulis: "Fazril", kategori: "Petualangan", rating: 4.5, color: "#f59e0b" },
    { id: 2, judul: "Ayat Ayat Cinta", penulis: "Habiburrahman", kategori: "Romance", rating: 4.8, color: "#ec4899" },
    { id: 3, judul: "The Psychology of Money", penulis: "Morgan Housel", kategori: "Finance", rating: 4.9, color: "#10b981" },
    { id: 4, judul: "Atomic Habits", penulis: "James Clear", kategori: "Self Development", rating: 4.7, color: "#8b5cf6" },
    { id: 5, judul: "Sapiens", penulis: "Yuval Noah Harari", kategori: "Sejarah", rating: 4.6, color: "#3b82f6" },
    { id: 6, judul: "Clean Code", penulis: "Robert C. Martin", kategori: "Teknologi", rating: 4.8, color: "#06b6d4" },
  ];

  const filteredBooks = books.filter((book) =>
    book.judul.toLowerCase().includes(search.toLowerCase())
  );

  const handleDetailPress = (bookId: number) => {
    router.push({
      pathname: "/detail",
      params: { id: bookId },
    });
  };

  const toggleWishlist = (bookId: number) => {
    setWishlist((prev) =>
      prev.includes(bookId)
        ? prev.filter((id) => id !== bookId)
        : [...prev, bookId]
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f8fafc" }}>
      {/* HEADER dengan Profile & Notifikasi */}
      <LinearGradient
        colors={['#2563eb', '#1d4ed8']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>Hi, Muhamad Fazril 👋</Text>
          <Text style={styles.headerSubtitle}>Selamat datang kembali!</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconButton}>
            <Bell color="#ffffff" size={22} />
            <Badge size={8} style={styles.notifBadge} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.profileButton}>
            <LinearGradient
              colors={['#60a5fa', '#3b82f6']}
              style={styles.avatarContainer}
            >
              <User color="#ffffff" size={20} />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 90 }}
      >
        {/* HERO dengan Gradient */}
        <LinearGradient
          colors={['#dbeafe', '#eff6ff', '#ffffff']}
          style={styles.hero}
        >
          <View style={styles.heroContent}>
            <Chip
              mode="flat"
              style={styles.badge}
              textStyle={styles.badgeText}
              icon={() => <Sparkles color="#2563eb" size={14} />}
            >
              Digital Library Experience ✨
            </Chip>
            
            <Text variant="displaySmall" style={styles.heroTitle}>
              Welcome to{"\n"}LearnSphere Library
            </Text>

            <Text variant="bodyMedium" style={styles.heroDesc}>
              Temukan berbagai koleksi buku digital terbaik dan perluas wawasanmu kapan saja, di mana saja.
            </Text>

            <View style={styles.statsContainer}>
              <LinearGradient
                colors={['#ffffff', '#f8fafc']}
                style={styles.statChip}
              >
                <View style={styles.statIconBg}>
                  <BookOpen color="#2563eb" size={16} />
                </View>
                <View>
                  <Text style={styles.statNumber}>{books.length}+</Text>
                  <Text style={styles.statLabel}>Buku</Text>
                </View>
              </LinearGradient>

              <LinearGradient
                colors={['#ffffff', '#f8fafc']}
                style={styles.statChip}
              >
                <View style={[styles.statIconBg, { backgroundColor: '#fee2e2' }]}>
                  <Heart color="#ef4444" size={16} />
                </View>
                <View>
                  <Text style={styles.statNumber}>{wishlist.length}</Text>
                  <Text style={styles.statLabel}>Wishlist</Text>
                </View>
              </LinearGradient>

              <LinearGradient
                colors={['#ffffff', '#f8fafc']}
                style={styles.statChip}
              >
                <View style={[styles.statIconBg, { backgroundColor: '#fef3c7' }]}>
                  <TrendingUp color="#f59e0b" size={16} />
                </View>
                <View>
                  <Text style={styles.statNumber}>Top</Text>
                  <Text style={styles.statLabel}>Rated</Text>
                </View>
              </LinearGradient>
            </View>
          </View>
        </LinearGradient>

        {/* CONTENT */}
        <View style={styles.content}>
          {/* SEARCH dengan Shadow */}
          <Surface style={styles.searchCard} elevation={3}>
            <TextInput
              mode="outlined"
              placeholder="Cari buku favoritmu..."
              value={search}
              onChangeText={setSearch}
              left={<TextInput.Icon icon={() => <Search color="#9ca3af" size={20} />} />}
              style={styles.searchInput}
              outlineStyle={styles.searchInputOutline}
              theme={{
                colors: {
                  primary: "#2563eb",
                  outline: "#e5e7eb",
                },
              }}
            />

            <View style={styles.resultInfo}>
              <Text style={styles.resultText}>
                <Text style={styles.resultBold}>{filteredBooks.length}</Text> dari{" "}
                <Text style={styles.resultBold}>{books.length}</Text> buku tersedia
              </Text>

              {search !== "" && (
                <Button 
                  mode="text" 
                  onPress={() => setSearch("")} 
                  textColor="#2563eb"
                  compact
                >
                  Reset
                </Button>
              )}
            </View>
          </Surface>

          {/* SECTION HEADER */}
          <View style={styles.sectionHeader}>
            <View>
              <Text variant="titleLarge" style={styles.sectionTitle}>
                📚 Koleksi Buku
              </Text>
              <Text variant="bodySmall" style={styles.sectionSubtitle}>
                Temukan buku favoritmu
              </Text>
            </View>

            <TouchableOpacity
              style={styles.seeAllButton}
              onPress={() => setShowAllBooks(!showAllBooks)}
            >
              <Text style={styles.seeAllText}>
                {showAllBooks ? "Sembunyikan" : "Lihat Semua"}
              </Text>
              <ChevronRight size={18} color="#2563eb" />
            </TouchableOpacity>
          </View>

          {/* LIST BUKU */}
          {filteredBooks.length === 0 ? (
            <Surface style={styles.emptyCard} elevation={2}>
              <View style={styles.emptyIconContainer}>
                <BookOpen color="#93c5fd" size={48} />
              </View>
              <Text style={styles.emptyTitle}>Buku tidak ditemukan</Text>
              <Text style={styles.emptyDesc}>Coba kata kunci lain atau reset pencarian</Text>
            </Surface>
          ) : showAllBooks ? (
            <View style={styles.booksGrid}>
              {filteredBooks.map((book) => (
                <Surface key={book.id} style={styles.bookCard} elevation={4}>
                  <TouchableOpacity
                    style={styles.wishlistButton}
                    onPress={() => toggleWishlist(book.id)}
                  >
                    <Heart
                      size={20}
                      color={wishlist.includes(book.id) ? "#ef4444" : "#9ca3af"}
                      fill={wishlist.includes(book.id) ? "#ef4444" : "none"}
                    />
                  </TouchableOpacity>

                  <LinearGradient
                    colors={[book.color + '20', book.color + '10']}
                    style={styles.bookIconContainer}
                  >
                    <BookOpen color={book.color} size={44} />
                  </LinearGradient>

                  <View style={styles.ratingContainer}>
                    <Star size={14} color="#f59e0b" fill="#f59e0b" />
                    <Text style={styles.ratingText}>{book.rating}</Text>
                  </View>

                  <Text style={styles.bookTitle}>{book.judul}</Text>
                  <Text style={styles.bookAuthor}>by {book.penulis}</Text>

                  <Chip 
                    mode="flat" 
                    style={[styles.bookCategory, { backgroundColor: book.color + '20' }]}
                    textStyle={{ color: book.color, fontSize: 11, fontWeight: '600' }}
                  >
                    {book.kategori}
                  </Chip>

                  <LinearGradient
                    colors={['#2563eb', '#1d4ed8']}
                    style={styles.detailButton}
                  >
                    <TouchableOpacity onPress={() => handleDetailPress(book.id)}>
                      <Text style={styles.detailButtonText}>Lihat Detail →</Text>
                    </TouchableOpacity>
                  </LinearGradient>
                </Surface>
              ))}
            </View>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingLeft: 20 }}>
              {filteredBooks.map((book) => (
                <Surface key={book.id} style={styles.bookCardHorizontal} elevation={4}>
                  <TouchableOpacity
                    style={styles.wishlistButtonSmall}
                    onPress={() => toggleWishlist(book.id)}
                  >
                    <Heart
                      size={18}
                      color={wishlist.includes(book.id) ? "#ef4444" : "#9ca3af"}
                      fill={wishlist.includes(book.id) ? "#ef4444" : "none"}
                    />
                  </TouchableOpacity>

                  <LinearGradient
                    colors={[book.color + '20', book.color + '10']}
                    style={styles.bookIconContainerHorizontal}
                  >
                    <BookOpen color={book.color} size={36} />
                  </LinearGradient>

                  <View style={styles.ratingContainerSmall}>
                    <Star size={12} color="#f59e0b" fill="#f59e0b" />
                    <Text style={styles.ratingTextSmall}>{book.rating}</Text>
                  </View>

                  <Text style={styles.bookTitleSmall} numberOfLines={2}>{book.judul}</Text>
                  <Text style={styles.bookAuthorSmall} numberOfLines={1}>{book.penulis}</Text>

                  <Chip 
                    mode="flat" 
                    style={[styles.bookCategorySmall, { backgroundColor: book.color + '20' }]}
                    textStyle={{ color: book.color, fontSize: 10, fontWeight: '600' }}
                  >
                    {book.kategori}
                  </Chip>

                  <LinearGradient
                    colors={['#2563eb', '#1d4ed8']}
                    style={styles.detailButtonSmall}
                  >
                    <TouchableOpacity onPress={() => handleDetailPress(book.id)}>
                      <Text style={styles.detailButtonTextSmall}>Detail →</Text>
                    </TouchableOpacity>
                  </LinearGradient>
                </Surface>
              ))}
            </ScrollView>
          )}
        </View>
      </ScrollView>
      <BottomNavBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  headerLeft: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffffff",
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#dbeafe",
    marginTop: 2,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconButton: {
    position: "relative",
    padding: 10,
    borderRadius: 12,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },
  notifBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#ef4444",
  },
  profileButton: {
    padding: 0,
  },
  avatarContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#ffffff",
  },
  hero: {
    paddingBottom: 32,
  },
  heroContent: {
    paddingHorizontal: 20,
    paddingTop: 28,
    alignItems: "center",
  },
  badge: {
    backgroundColor: "#ffffff",
    marginBottom: 18,
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    
  },
  badgeText: {
    color: "#2563eb",
    fontWeight: "700",
    fontSize: 11,
  },
  heroTitle: {
    color: "#1e40af",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
  },
  heroDesc: {
    color: "#475569",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 24,
    paddingHorizontal: 10,
  },
  statsContainer: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 10,
  },
  statChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  statIconBg: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#dbeafe",
    justifyContent: "center",
    alignItems: "center",
  },
  statNumber: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1f2937",
  },
  statLabel: {
    fontSize: 10,
    color: "#6b7280",
    marginTop: -2,
  },
  content: {
    paddingVertical: 24,
    paddingBottom: 40,
  },
  searchCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 24,
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  searchInput: {
    backgroundColor: "#f9fafb",
    marginBottom: 12,
  },
  searchInputOutline: {
    borderRadius: 14,
    borderWidth: 0,
  },
  resultInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  resultText: {
    color: "#6b7280",
    fontSize: 13,
  },
  resultBold: {
    fontWeight: "bold",
    color: "#2563eb",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 18,
  },
  sectionTitle: {
    color: "#1f2937",
    fontWeight: "bold",
  },
  sectionSubtitle: {
    color: "#6b7280",
    marginTop: 2,
  },
  seeAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#eff6ff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  seeAllText: {
    color: "#2563eb",
    fontWeight: "600",
    fontSize: 13,
  },
  emptyCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 40,
    marginHorizontal: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    backgroundColor: "#eff6ff",
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  emptyTitle: {
    color: "#1f2937",
    fontWeight: "600",
    fontSize: 16,
    marginBottom: 6,
  },
  emptyDesc: {
    color: "#6b7280",
    fontSize: 13,
  },
  booksGrid: {
    gap: 16,
    paddingHorizontal: 20,
    paddingBottom: 28,
  },
  bookCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 16,
    position: "relative",
    overflow: "visible",
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
  wishlistButton: {
    position: "absolute",
    right: 12,
    top: 12,
    zIndex: 10,
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  bookIconContainer: {
    height: 100,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    marginBottom: 8,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#f59e0b",
  },
  bookTitle: {
    color: "#1f2937",
    fontWeight: "bold",
    fontSize: 15,
    marginBottom: 4,
    textAlign: "center",
  },
  bookAuthor: {
    color: "#6b7280",
    marginBottom: 10,
    textAlign: "center",
    fontSize: 12,
  },
  bookCategory: {
    alignSelf: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    minHeight: 28,
    borderRadius: 12,
    marginBottom: 14,
  },
  detailButton: {
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
  },
  detailButtonText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 14,
  },
  bookCardHorizontal: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 14,
    width: 160,
    overflow: "visible",
    marginRight: 12,
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
  wishlistButtonSmall: {
    position: "absolute",
    right: 10,
    top: 10,
    zIndex: 10,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },
  bookIconContainerHorizontal: {
    height: 80,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  ratingContainerSmall: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    marginBottom: 6,
  },
  ratingTextSmall: {
    fontSize: 11,
    fontWeight: "600",
    color: "#f59e0b",
  },
  bookTitleSmall: {
    color: "#1f2937",
    fontWeight: "bold",
    fontSize: 13,
    marginBottom: 4,
    textAlign: "center",
    minHeight: 34,
  },
  bookAuthorSmall: {
    color: "#6b7280",
    marginBottom: 8,
    textAlign: "center",
    fontSize: 11,
  },
  bookCategorySmall: {
    alignSelf: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    minHeight: 24,
    borderRadius: 10,
    marginBottom: 10,
  },
  detailButtonSmall: {
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: "center",
  },
  detailButtonTextSmall: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 12,
  },
});
