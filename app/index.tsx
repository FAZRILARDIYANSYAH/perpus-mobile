import React from "react";
import { View, StyleSheet, ScrollView, Image, TouchableOpacity } from "react-native";
import { Text, Button, Surface, Chip, TextInput, Divider } from "react-native-paper";
import { useRouter } from "expo-router";
import { BookOpen, Users, Layers } from "lucide-react-native";

export default function Home() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");

  return (
    <ScrollView style={styles.container}>
      {/* HERO SECTION */}
      <View style={styles.hero}>
        <View style={styles.heroContent}>
          <Chip 
            mode="flat" 
            style={styles.badge}
            textStyle={styles.badgeText}
          >
            🚀 Digital Library Platform
          </Chip>

          <Text variant="displaySmall" style={styles.heroTitle}>
            Your Sphere of Knowledge Begins Here!
          </Text>

          <Text variant="bodyLarge" style={styles.heroDesc}>
            LearnSphere Library menghadirkan pengalaman membaca modern — 
            mudah diakses, informatif, dan penuh inspirasi.
          </Text>

          <Button
            mode="contained"
            onPress={() => router.replace("/login")}
            style={styles.heroButton}
            contentStyle={styles.heroButtonContent}
            labelStyle={styles.heroButtonLabel}
            buttonColor="#2563eb"
          >
            GET STARTED →
          </Button>
        </View>

       <Image
        source={require("../assets/images/cover/karakter-perpus.jpg")}
        style={styles.heroImage}
        resizeMode="contain"
      />

      </View>

      {/* ABOUT SECTION */}
      <View style={styles.section}>
        <Chip 
          mode="flat" 
          style={styles.sectionBadge}
          textStyle={styles.badgeText}
        >
          TENTANG KAMI
        </Chip>

        <Text variant="headlineLarge" style={styles.sectionTitle}>
          About Library
        </Text>

        <Text variant="bodyLarge" style={styles.sectionDesc}>
          LearnSphere Library hadir sebagai tempat membaca digital modern
          yang menyediakan ribuan buku, koleksi pengetahuan, dan sumber
          edukasi berkualitas untuk mendukung proses belajar sepanjang hayat.
        </Text>

        {/* Statistics */}
        <View style={styles.statsContainer}>
          {[
            { num: "10,000+", label: "Koleksi Buku", Icon: BookOpen },
            { num: "5,000+", label: "Pengguna Aktif", Icon: Users },
            { num: "50+", label: "Kategori", Icon: Layers }
          ].map((stat, i) => (
            <Surface key={i} style={styles.statCard} elevation={2}>
              <stat.Icon color="#2563eb" size={40} style={styles.statIcon} />
              <Text variant="displaySmall" style={styles.statNumber}>
                {stat.num}
              </Text>
              <Text variant="bodyMedium" style={styles.statLabel}>
                {stat.label}
              </Text>
            </Surface>
          ))}
        </View>
      </View>

      {/* BOOK CATEGORY */}
      <View style={styles.section}>
        <Chip 
          mode="flat" 
          style={styles.sectionBadge}
          textStyle={styles.badgeText}
        >
          KATEGORI
        </Chip>

        <Text variant="headlineLarge" style={styles.sectionTitle}>
          Book Categories
        </Text>

        <View style={styles.categoryGrid}>
          {[
            { name: "Teknologi", icon: "💻" },
            { name: "Sejarah", icon: "📜" },
            { name: "Psikologi", icon: "🧠" },
            { name: "Pemrograman", icon: "⚡" },
            { name: "Bisnis", icon: "💼" },
            { name: "Sains", icon: "🔬" },
            { name: "Fiksi", icon: "📖" },
            { name: "Sastra", icon: "✍️" },
          ].map((item, i) => (
            <TouchableOpacity key={i} activeOpacity={0.7}>
              <Surface style={styles.categoryCard} elevation={1}>
                <Text style={styles.categoryIcon}>{item.icon}</Text>
                <Text variant="bodyLarge" style={styles.categoryName}>
                  {item.name}
                </Text>
              </Surface>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* POPULAR BOOKS */}
      <View style={styles.section}>
        <Chip 
          mode="flat" 
          style={styles.sectionBadge}
          textStyle={styles.badgeText}
        >
          TRENDING
        </Chip>

        <Text variant="headlineLarge" style={styles.sectionTitle}>
          Popular Books
        </Text>

        <View style={styles.booksContainer}>
          {[
           {
  id: 1,
  title: "5 CM",
  author: "Fazril",
  category: "Petualangan",
  img: require("../assets/images/cover/5cm.jpg"),
},
{
  id: 2,
  title: "Ayat Ayat Cinta",
  author: "James Clear",
  category: "Self Development",
  img: require("../assets/images/cover/ayat-cinta.jpg"), // ← FIX SPASI
},
{
  id: 3,
  title: "The Psychology of Money",
  author: "Morgan Housel",
  category: "Finance",
  img: require("../assets/images/cover/money.jpg"),
},

          ].map((book) => (
            <Surface key={book.id} style={styles.bookCard} elevation={2}>
              <View style={styles.bookImageContainer}>
                <Image
                  source={book.img}
                  style={styles.bookImage}
                  resizeMode="contain"
                />
              </View>

              <Text variant="titleLarge" style={styles.bookTitle} numberOfLines={2}>
                {book.title}
              </Text>
              
              <Text variant="bodyMedium" style={styles.bookAuthor}>
                Penulis: {book.author}
              </Text>

              <Chip 
                mode="flat" 
                style={styles.bookCategory}
                textStyle={styles.bookCategoryText}
              >
                {book.category}
              </Chip>

              <Button
                mode="contained"
                onPress={() => router.replace("/register")}
                style={styles.bookButton}
                buttonColor="#2563eb"
              >
                Lihat Detail →
              </Button>
            </Surface>
          ))}
        </View>
      </View>

      {/* TESTIMONIAL */}
      <View style={styles.section}>
        <Chip 
          mode="flat" 
          style={styles.sectionBadge}
          textStyle={styles.badgeText}
        >
          TESTIMONI
        </Chip>

        <Text variant="headlineLarge" style={styles.sectionTitle}>
          What Our Readers Say
        </Text>

        <View style={styles.testimonialContainer}>
          {[
            {
              name: "Andi",
              desc: "Banyak banget pilihan bukunya! Membantu saya belajar coding.",
              avatar: "👨"
            },
            {
              name: "Bunga",
              desc: "UI webnya rapi dan enak dipakai. Suka banget!",
              avatar: "👩"
            },
            {
              name: "Dewi",
              desc: "Buku yang saya cari banyak tersedia. Keren!",
              avatar: "👩‍💼"
            },
          ].map((item, i) => (
            <Surface key={i} style={styles.testimonialCard} elevation={2}>
              <Text style={styles.testimonialAvatar}>{item.avatar}</Text>
              <Text variant="bodyLarge" style={styles.testimonialDesc}>
                "{item.desc}"
              </Text>
              <Text variant="titleMedium" style={styles.testimonialName}>
                {item.name}
              </Text>
            </Surface>
          ))}
        </View>
      </View>

      {/* NEWSLETTER */}
      <View style={styles.newsletter}>
        <Text variant="headlineMedium" style={styles.newsletterTitle}>
          Newsletter
        </Text>
        <Text variant="bodyMedium" style={styles.newsletterDesc}>
          Tetap terhubung dengan LearnSphere! Dapatkan informasi terbaru tentang buku populer, event literasi, dan promo menarik lainnya.
        </Text>

        <View style={styles.newsletterForm}>
          <TextInput
            mode="outlined"
            placeholder="Masukkan email kamu..."
            value={email}
            onChangeText={setEmail}
            style={styles.newsletterInput}
            outlineStyle={styles.newsletterInputOutline}
            textColor="#ffffff"
            placeholderTextColor="#9ca3af"
            theme={{
              colors: {
                primary: "#2563eb",
                outline: "#475569",
              },
            }}
          />
          <Button
            mode="contained"
            onPress={() => {}}
            style={styles.newsletterButton}
            buttonColor="#2563eb"
          >
            Submit
          </Button>
        </View>
      </View>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Divider style={styles.footerDivider} />
        
        {[
          {
            title: "Tentang LearnSphere",
            items: [
              "LearnSphere adalah platform perpustakaan digital yang menyediakan ribuan koleksi buku dan sumber belajar untuk mendukung proses pendidikan modern.",
            ],
          },
          {
            title: "Layanan",
            items: [
              "Peminjaman Buku",
              "Baca Online",
              "E-Learning",
              "Konsultasi Akademik",
            ],
          },
          {
            title: "Koleksi",
            items: [
              "Buku Pelajaran",
              "Literatur Umum",
              "Majalah Digital",
              "Buku Fiksi",
            ],
          },
        ].map((col, i) => (
          <View key={i} style={styles.footerSection}>
            <Text variant="titleMedium" style={styles.footerTitle}>
              {col.title}
            </Text>
            {col.items.map((item, j) => (
              <Text key={j} variant="bodyMedium" style={styles.footerItem}>
                {item}
              </Text>
            ))}
          </View>
        ))}

        <Text variant="bodySmall" style={styles.copyright}>
          © 2025 LearnSphere Library. All rights reserved. Made with 💙
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  hero: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
    backgroundColor: "#eff6ff",
  },
  heroContent: {
    alignItems: "center",
    marginBottom: 30,
  },
  badge: {
    backgroundColor: "#dbeafe",
    marginBottom: 20,
  },
  badgeText: {
    color: "#2563eb",
    fontWeight: "600",
    fontSize: 12,
  },
  heroTitle: {
    color: "#2563eb",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  heroDesc: {
    color: "#374151",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 30,
    paddingHorizontal: 10,
  },
  heroButton: {
    borderRadius: 24,
    width: "80%",
  },
  heroButtonContent: {
    paddingVertical: 8,
  },
  heroButtonLabel: {
    fontSize: 16,
    fontWeight: "600",
  },
  heroImage: {
    width: "100%",
    height: 300,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  sectionBadge: {
    backgroundColor: "#dbeafe",
    alignSelf: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    color: "#2563eb",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
  },
  sectionDesc: {
    color: "#374151",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 30,
  },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 16,
  },
  statCard: {
    width: "30%",
    backgroundColor: "#eff6ff",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#bfdbfe",
  },
  statIcon: {
    marginBottom: 12,
  },
  statNumber: {
    color: "#2563eb",
    fontWeight: "bold",
    marginBottom: 8,
    fontSize: 20,
  },
  statLabel: {
    color: "#374151",
    fontWeight: "600",
    textAlign: "center",
    fontSize: 11,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  categoryCard: {
    width: 100,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  categoryIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  categoryName: {
    color: "#1f2937",
    fontWeight: "600",
    textAlign: "center",
  },
  booksContainer: {
    gap: 16,
  },
  bookCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  bookImageContainer: {
    height: 200,
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  bookImage: {
    width: "100%",
    height: "100%",
  },
  bookTitle: {
    color: "#1f2937",
    fontWeight: "bold",
    marginBottom: 8,
  },
  bookAuthor: {
    color: "#6b7280",
    marginBottom: 12,
  },
  bookCategory: {
    backgroundColor: "#dbeafe",
    alignSelf: "flex-start",
    marginBottom: 16,
  },
  bookCategoryText: {
    color: "#1e40af",
    fontSize: 11,
    fontWeight: "600",
  },
  bookButton: {
    borderRadius: 24,
  },
  testimonialContainer: {
    gap: 16,
  },
  testimonialCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    alignItems: "center",
  },
  testimonialAvatar: {
    fontSize: 48,
    marginBottom: 16,
  },
  testimonialDesc: {
    color: "#374151",
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 16,
  },
  testimonialName: {
    color: "#2563eb",
    fontWeight: "bold",
  },
  newsletter: {
    backgroundColor: "#1e293b",
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  newsletterTitle: {
    color: "#ffffff",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
  },
  newsletterDesc: {
    color: "#d1d5db",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 24,
  },
  newsletterForm: {
    gap: 12,
  },
  newsletterInput: {
    backgroundColor: "#334155",
  },
  newsletterInputOutline: {
    borderRadius: 12,
    borderColor: "#475569",
  },
  newsletterButton: {
    borderRadius: 24,
  },
  footer: {
    backgroundColor: "#1e293b",
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  footerDivider: {
    backgroundColor: "#475569",
    marginBottom: 30,
  },
  footerSection: {
    marginBottom: 24,
  },
  footerTitle: {
    color: "#ffffff",
    fontWeight: "bold",
    marginBottom: 12,
  },
  footerItem: {
    color: "#9ca3af",
    marginBottom: 8,
    lineHeight: 20,
  },
  copyright: {
    color: "#9ca3af",
    textAlign: "center",
    marginTop: 20,
  },
});