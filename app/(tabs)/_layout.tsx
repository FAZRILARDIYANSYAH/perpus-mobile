import { Tabs } from "expo-router";
import React from "react";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { HapticTab } from "@/components/haptic-tab";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        tabBarButton: HapticTab,
      }}
    >
      {/** === TAB UTAMA === */}
      <Tabs.Screen
        name="homepage"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <IconSymbol name="house.fill" size={28} color={color} />
          ),
        }}
      />

      {/** === HALAMAN DI LUAR TAB BAR === */}
      <Tabs.Screen
        name="detail"
        options={{ href: null }}
      />

      <Tabs.Screen
        name="kategori"
        options={{ href: null }}
      />

      <Tabs.Screen
        name="peminjaman"
        options={{ href: null }}
      />

      <Tabs.Screen
        name="wishlist"
        options={{ href: null }}
      />

      {/** index.tsx → redirect/placeholder saja */}
      <Tabs.Screen
        name="index"
        options={{ href: null }}
      />
    </Tabs>
  );
}
