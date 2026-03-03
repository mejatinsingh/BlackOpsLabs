import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  Image,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SystemNavigationBar from "react-native-system-navigation-bar";

const navigation = [
  { name: "Dashboard", href: "/", current: true },
  { name: "Team", href: "/team", current: false },
  { name: "Projects", href: "/projects", current: false },
  { name: "Calendar", href: "/calendar", current: false },
];

function classNames(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export default function Navbar() {
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  useEffect(() => {
    // Set system navigation bar style (Android only)
    if (Platform.OS === "android") {
      SystemNavigationBar.setNavigationColor("#1F2937", "light"); // gray-800 with light icons
      SystemNavigationBar.setNavigationBarDividerColor("#374151"); // gray-700
    }
  }, []);

  return (
    <View className="bg-gray-800">
      <SafeAreaView edges={["top"]}>
        {/* Main navbar */}
        <View className="px-4 py-3">
          <View className="flex-row items-center justify-between">
            {/* Logo */}
            <View className="mr-4">
              <Image
                source={{
                  uri: "https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500",
                }}
                style={{ width: 32, height: 32 }}
                resizeMode="contain"
              />
            </View>

            {/* Horizontal Navigation */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              className="flex-1"
            >
              <View className="flex-row gap-2">
                {navigation.map((item) => (
                  <TouchableOpacity
                    key={item.name}
                    className={classNames(
                      item.current ? "bg-gray-900" : "",
                      "rounded-md px-4 py-2"
                    )}
                  >
                    <Text
                      className={classNames(
                        item.current ? "text-white" : "text-gray-300",
                        "text-sm font-medium"
                      )}
                    >
                      {item.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            {/* Right side - Notification & Profile */}
            <View className="flex-row items-center gap-3 ml-4">
              {/* Notification button */}
              <TouchableOpacity className="p-1">
                <Ionicons
                  name="notifications-outline"
                  size={24}
                  color="#9CA3AF"
                />
              </TouchableOpacity>

              {/* Profile */}
              <TouchableOpacity
                onPress={() => setProfileMenuOpen(!profileMenuOpen)}
              >
                <Image
                  source={{
                    uri: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
                  }}
                  style={{ width: 32, height: 32 }}
                  className="rounded-full"
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>

      {/* Profile Menu Modal */}
      <Modal
        visible={profileMenuOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setProfileMenuOpen(false)}
      >
        <Pressable className="flex-1" onPress={() => setProfileMenuOpen(false)}>
          <View className="absolute right-4 top-20 w-48 rounded-md bg-white py-1 shadow-lg">
            <TouchableOpacity className="px-4 py-3 border-b border-gray-100">
              <Text className="text-sm text-gray-700">Your profile</Text>
            </TouchableOpacity>
            <TouchableOpacity className="px-4 py-3 border-b border-gray-100">
              <Text className="text-sm text-gray-700">Settings</Text>
            </TouchableOpacity>
            <TouchableOpacity className="px-4 py-3">
              <Text className="text-sm text-gray-700">Sign out</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}
