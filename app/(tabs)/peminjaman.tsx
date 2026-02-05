import React, { useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { Text, Surface } from "react-native-paper";
import { BookOpen, Clock, CheckCircle } from "lucide-react-native";
import BottomNavBar from "@/app/component/sidebar";
import { LinearGradient } from "expo-linear-gradient";

export default function PeminjamanPage() {
  const borrowed = [
    { id: 1, judul: "Atomic Habits", deadline: "12 Feb 2025", status: "Dipinjam", color: "#8b5cf6" },
    { id: 2, judul: "Sapiens", deadline: "28 Feb 2025", status: "Diproses", color: "#3b82f6" },
  ];

  const stats = {
    dipinjam: borrowed.filter(b => b.status === "Dipinjam").length,
    diproses: borrowed.filter(b => b.status === "Diproses").length,
    selesai: borrowed.filter(b => b.status === "Selesai").length,
  };

    const getStatusColor = (status: string) => {
    switch (status) {
      case "Dipinjam": return { bg: "#3b82f6", text: "#fff" };
      case "Diproses": return { bg: "#f59e0b", text: "#fff" };
      case "Selesai": return { bg: "#22c55e", text: "#fff" };
      default: return { bg: "#e5e7eb", text: "#374151" };
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f8fafc" }}>
      <LinearGradient colors={["#2563eb", "#1d4ed8"]} style={styles.header}>
        <Text style={styles.headerTitle}>Peminjaman 📘</Text>
        <Text style={styles.headerSubtitle}>Buku yang sedang kamu pinjam</Text>
      </LinearGradient>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>

        {/* Statistik Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View style={styles.statIconBoxBlue}>
              <BookOpen color="#fff" size={26} />
            </View>
            <Text style={styles.statLabel}>Dipinjam</Text>
            <Text style={styles.statValue}>{stats.dipinjam}</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statIconBoxOrange}>
              <Clock color="#fff" size={26} />
            </View>
            <Text style={styles.statLabel}>Diproses</Text>
            <Text style={styles.statValue}>{stats.diproses}</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statIconBoxGreen}>
              <CheckCircle color="#fff" size={26} />
            </View>
            <Text style={styles.statLabel}>Selesai</Text>
            <Text style={styles.statValue}>{stats.selesai}</Text>
          </View>
        </View>

        {/* List Buku Dipinjam */}
        {borrowed.map((item) => {
          const status = getStatusColor(item.status);

          return (
            <Surface key={item.id} style={styles.card} elevation={5}>
              <LinearGradient
                colors={[item.color + "25", item.color + "10"]}
                style={styles.iconBox}
              >
                <BookOpen size={40} color={item.color} />
              </LinearGradient>

              <View style={{ flex: 1 }}>
                <Text style={styles.bookTitle}>{item.judul}</Text>

                <View style={styles.deadlineRow}>
                  <Clock size={14} color="#ef4444" />
                  <Text style={styles.deadlineText}>Batas: {item.deadline}</Text>
                </View>

                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: status.bg },
                  ]}
                >
                  <Text style={{ color: status.text, fontWeight: "700" }}>
                    {item.status}
                  </Text>
                </View>
              </View>
            </Surface>
          );
        })}

        {borrowed.length === 0 && (
          <View style={styles.emptyContainer}>
            <Clock size={60} color="#9ca3af" />
            <Text style={styles.emptyTitle}>Belum ada peminjaman</Text>
            <Text style={styles.emptyText}>
              Pinjam buku untuk melihat daftar di sini
            </Text>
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
    paddingBottom: 26,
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

  // Statistik
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginTop: 20,
  },
  statCard: {
    width: "31%",
    backgroundColor: "#fff",
    paddingVertical: 16,
    paddingHorizontal: 10,
    borderRadius: 18,
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 3 },
  },
  statIconBoxBlue: {
    backgroundColor: "#3b82f6",
    padding: 10,
    borderRadius: 14,
    marginBottom: 6,
  },
  statIconBoxOrange: {
    backgroundColor: "#f59e0b",
    padding: 10,
    borderRadius: 14,
    marginBottom: 6,
  },
  statIconBoxGreen: {
    backgroundColor: "#22c55e",
    padding: 10,
    borderRadius: 14,
    marginBottom: 6,
  },
  statLabel: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 2,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1f2937",
  },

  // Cards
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
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
  },
  iconBox: {
    width: 70,
    height: 70,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  bookTitle: {
    fontWeight: "700",
    fontSize: 17,
    color: "#1f2937",
  },
  deadlineRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    gap: 6,
  },
  deadlineText: {
    color: "#ef4444",
    fontWeight: "600",
    fontSize: 13,
  },

  statusBadge: {
    marginTop: 8,
    alignSelf: "flex-start",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 10,
  },

  emptyContainer: {
    alignItems: "center",
    marginTop: 90,
  },
  emptyTitle: {
    marginTop: 10,
    fontSize: 20,
    fontWeight: "700",
    color: "#4b5563",
  },
  emptyText: {
    marginTop: 4,
    color: "#6b7280",
  },
});
