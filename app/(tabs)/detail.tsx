import React, { useState } from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";
import { Text, Surface, Button, Chip, Divider } from "react-native-paper";
import { useRouter, useLocalSearchParams } from "expo-router";
import { ArrowLeft, Heart, Share2, BookOpen, Calendar, Package, User } from "lucide-react-native";

export default function DetailBuku() {
  const router = useRouter();
  const params = useLocalSearchParams() as { id?: string | string[] | undefined };
  
  const [isFavorite, setIsFavorite] = useState(false);

  const bookDetails: Record<string, any> = {
    "1": {
      judul: "5 CM",
      penulis: "Fazril",
      kategori: "Petualangan",
      tahun: "2005",
      penerbit: "Grasindo",
      stok: 5,
      deskripsi: "Lima sahabat dengan mimpi setinggi lima sentimeter dari kening mereka. Sebuah perjalanan menakjubkan menuju puncak tertinggi di Pulau Jawa, Gunung Semeru. Kisah persahabatan, perjuangan, dan mimpi yang mengajarkan kita untuk tidak pernah menyerah.",
    },
    "2": {
      judul: "Ayat Ayat Cinta",
      penulis: "Habiburrahman",
      kategori: "Romance",
      tahun: "2004",
      penerbit: "Republika",
      stok: 3,
      deskripsi: "Sebuah novel religi yang mengisahkan perjalanan cinta seorang mahasiswa Indonesia di Mesir. Kisah cinta yang penuh dengan nilai-nilai Islam, pengorbanan, dan kesetiaan yang mendalam.",
    },
    "3": {
      judul: "The Psychology of Money",
      penulis: "Morgan Housel",
      kategori: "Finance",
      tahun: "2020",
      penerbit: "Harriman House",
      stok: 8,
      deskripsi: "Buku yang mengungkap hubungan kompleks antara psikologi manusia dan keputusan keuangan. Mengajarkan bahwa kesuksesan finansial bukan tentang seberapa pintar Anda, tetapi tentang bagaimana Anda berperilaku.",
    },
    "4": {
      judul: "Atomic Habits",
      penulis: "James Clear",
      kategori: "Self Development",
      tahun: "2018",
      penerbit: "Avery",
      stok: 12,
      deskripsi: "Panduan praktis untuk membangun kebiasaan baik dan menghilangkan kebiasaan buruk. Mengajarkan sistem yang telah terbukti untuk meningkatkan produktivitas dan mencapai tujuan hidup Anda.",
    },
    "5": {
      judul: "Sapiens",
      penulis: "Yuval Noah Harari",
      kategori: "Sejarah",
      tahun: "2011",
      penerbit: "Harvill Secker",
      stok: 6,
      deskripsi: "Sebuah narasi singkat tentang sejarah manusia, dari zaman batu hingga era modern. Mengeksplorasi bagaimana Homo sapiens berhasil mendominasi dunia dan apa yang menanti kita di masa depan.",
    },
    "6": {
      judul: "Clean Code",
      penulis: "Robert C. Martin",
      kategori: "Teknologi",
      tahun: "2008",
      penerbit: "Prentice Hall",
      stok: 4,
      deskripsi: "Panduan untuk menulis kode yang bersih, mudah dibaca, dan mudah dipelihara. Buku wajib bagi setiap programmer yang ingin meningkatkan kualitas code mereka.",
    },
  };

  const id = Array.isArray(params.id) ? params.id[0] : params.id ?? "1";
  const book: any = bookDetails[id] ?? bookDetails["1"];

  const handleBorrow = () => {
    if (book.stok > 0) {
      Alert.alert(
        "Konfirmasi Peminjaman",
        `Apakah Anda yakin ingin meminjam "${book.judul}"?`,
        [
          {
            text: "Batal",
            style: "cancel"
          },
          {
            text: "Ya, Pinjam",
            onPress: () => {
              // Simpan data buku yang dipilih (simulasi)
              // Dalam implementasi sebenarnya, simpan ke AsyncStorage atau state management
              Alert.alert(
                "Berhasil",
                "Buku berhasil ditambahkan ke daftar peminjaman. Silakan lanjutkan ke halaman peminjaman.",
                [
                  {
                    text: "OK",
                    onPress: () => {
                      // Navigate to peminjaman page
                      // router.push("/peminjaman");
                    }
                  }
                ]
              );
            }
          }
        ]
      );
    } else {
      Alert.alert("Stok Habis", "Maaf, buku ini sedang tidak tersedia.");
    }
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color="#ffffff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Detail Buku</Text>

        <View style={styles.headerActions}>
          <TouchableOpacity 
            style={styles.iconButton}
            onPress={() => setIsFavorite(!isFavorite)}
          >
            <Heart 
              size={22} 
              color={isFavorite ? "#ef4444" : "#ffffff"} 
              fill={isFavorite ? "#ef4444" : "none"}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <Share2 size={22} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* BOOK COVER & BASIC INFO */}
        <View style={styles.heroSection}>
          <Surface style={styles.bookCover} >
            <BookOpen size={60} color="#2563eb" />
          </Surface>

          <Text style={styles.bookTitle}>{book.judul}</Text>
          <Text style={styles.bookAuthor}>oleh {book.penulis}</Text>

          <Chip 
            mode="flat" 
            style={styles.categoryChip}
            textStyle={styles.categoryText}
          >
            {book.kategori}
          </Chip>
        </View>

        {/* BOOK INFORMATION CARDS */}
        <View style={styles.infoCardsContainer}>
          {/* Penulis Card */}
          <Surface style={styles.infoCard} elevation={2}>
            <View style={styles.iconContainer}>
              <User size={20} color="#3b82f6" />
            </View>
            <View style={styles.infoCardContent}>
              <Text style={styles.infoCardLabel}>Penulis</Text>
              <Text style={styles.infoCardValue}>{book.penulis}</Text>
            </View>
          </Surface>

          {/* Penerbit Card */}
          <Surface style={styles.infoCard} elevation={2}>
            <View style={[styles.iconContainer, { backgroundColor: "#ddd6fe" }]}>
              <BookOpen size={20} color="#7c3aed" />
            </View>
            <View style={styles.infoCardContent}>
              <Text style={styles.infoCardLabel}>Penerbit</Text>
              <Text style={styles.infoCardValue}>{book.penerbit}</Text>
            </View>
          </Surface>
        </View>

        {/* STATS ROW */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <View style={[styles.statIconBg, { backgroundColor: "#fef3c7" }]}>
              <Calendar size={20} color="#f59e0b" />
            </View>
            <Text style={styles.statLabel}>Tahun</Text>
            <Text style={styles.statValue}>{book.tahun}</Text>
          </View>

          <View style={styles.statBox}>
            <View style={[styles.statIconBg, { backgroundColor: "#ffe4e6" }]}>
              <BookOpen size={20} color="#f43f5e" />
            </View>
            <Text style={styles.statLabel}>Kategori</Text>
            <Text style={styles.statValue}>{book.kategori}</Text>
          </View>

          <View style={styles.statBox}>
            <View style={[styles.statIconBg, { backgroundColor: book.stok > 0 ? "#d1fae5" : "#fee2e2" }]}>
              <Package size={20} color={book.stok > 0 ? "#10b981" : "#ef4444"} />
            </View>
            <Text style={styles.statLabel}>Stok</Text>
            <Text style={[styles.statValue, { color: book.stok > 0 ? "#10b981" : "#ef4444" }]}>
              {book.stok}
            </Text>
          </View>
        </View>

        {/* DESCRIPTION */}
        <Surface style={styles.descriptionCard} elevation={2}>
          <Text style={styles.sectionTitle}>Deskripsi Buku</Text>
          <Text style={styles.descText}>{book.deskripsi}</Text>
        </Surface>

        {/* BOTTOM SPACING */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* FLOATING BORROW BUTTON */}
      <View style={styles.borrowButtonContainer}>
        <TouchableOpacity 
          style={[
            styles.borrowButton,
            book.stok === 0 && styles.borrowButtonDisabled
          ]}
          onPress={handleBorrow}
          disabled={book.stok === 0}
          activeOpacity={0.8}
        >
          <BookOpen size={22} color="#ffffff" />
          <Text style={styles.borrowButtonText}>
            {book.stok > 0 ? "Pinjam Buku Sekarang" : "Stok Habis"}
          </Text>
        </TouchableOpacity>
      </View>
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
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: "#2563eb",
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffffff",
    flex: 1,
    textAlign: "center",
    marginHorizontal: 16,
  },
  headerActions: {
    flexDirection: "row",
    gap: 8,
  },
  iconButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  heroSection: {
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 24,
    backgroundColor: "#ffffff",
  },
  bookCover: {
    width: 160,
    height: 220,
    borderRadius: 16,
    backgroundColor: "#eff6ff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#dbeafe",
  },
  bookTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1f2937",
    textAlign: "center",
    marginBottom: 8,
    paddingHorizontal: 16,
  },
  bookAuthor: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 16,
  },
  categoryChip: {
    backgroundColor: "#dbeafe",
    paddingHorizontal: 8,
  },
  categoryText: {
    color: "#1e40af",
    fontWeight: "600",
    fontSize: 13,
  },
  infoCardsContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 12,
  },
  infoCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#dbeafe",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  infoCardContent: {
    flex: 1,
  },
  infoCardLabel: {
    fontSize: 12,
    color: "#6b7280",
    marginBottom: 4,
    fontWeight: "500",
  },
  infoCardValue: {
    fontSize: 16,
    color: "#1f2937",
    fontWeight: "600",
  },
  statsContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  statIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  statLabel: {
    fontSize: 11,
    color: "#6b7280",
    marginBottom: 4,
    fontWeight: "500",
  },
  statValue: {
    fontSize: 16,
    color: "#1f2937",
    fontWeight: "bold",
  },
  descriptionCard: {
    backgroundColor: "#ffffff",
    marginHorizontal: 20,
    marginTop: 20,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 12,
  },
  descText: {
    fontSize: 14,
    color: "#4b5563",
    lineHeight: 22,
  },
  bottomSpacing: {
    height: 100,
  },
  borrowButtonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#ffffff",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  borrowButton: {
    backgroundColor: "#2563eb",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 16,
    gap: 10,
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  borrowButtonDisabled: {
    backgroundColor: "#9ca3af",
  },
  borrowButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
});