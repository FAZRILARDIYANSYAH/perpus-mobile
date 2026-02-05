import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter, usePathname } from "expo-router";
import { Home, Heart, BookOpen, ClipboardList } from "lucide-react-native";

export default function BottomNavBar() {
  const router = useRouter();
  const pathname = usePathname();

  const menus = [
    { name: "Beranda", icon: Home, path: "/" },
    { name: "Wishlist", icon: Heart, path: "/(tabs)/wishlist" },
    { name: "Kategori", icon: BookOpen, path: "/(tabs)/kategori" },
    { name: "Peminjaman", icon: ClipboardList, path: "/(tabs)/peminjaman" },
  ];

  return (
    <View style={styles.container}>
      {menus.map((item, index) => {
        const active = pathname === item.path;
        const IconComponent = item.icon;

        return (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={() => router.push(item.path)}
          >
            <View style={styles.iconWrapper}>
              <IconComponent
                size={24}
                color={active ? "#2563eb" : "#9ca3af"}
              />
            </View>

            <Text style={[styles.menuText, active && styles.activeText]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 8,
    justifyContent: "space-around",
    alignItems: "center",

    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,

    borderTopWidth: 0,

    elevation: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  menuItem: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 4,
    minWidth: 70,
  },
  iconWrapper: {
    marginBottom: 4,
  },
  menuText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#9ca3af",
  },
  activeText: {
    color: "#2563eb",
    fontWeight: "600",
  },
});
