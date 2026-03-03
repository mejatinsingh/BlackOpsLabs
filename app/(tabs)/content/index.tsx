import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

// Sample user data
const users = [
  {
    id: 1,
    name: "Sarah Johnson",
    age: 28,
    bio: "Adventure seeker | Coffee lover ☕ | Travel enthusiast 🌍",
    location: "New York, NY",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    interests: ["Travel", "Photography", "Yoga"],
  },
  {
    id: 2,
    name: "Emily Chen",
    age: 26,
    bio: "Artist 🎨 | Dog mom 🐕 | Bookworm 📚",
    location: "San Francisco, CA",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    interests: ["Art", "Reading", "Hiking"],
  },
  {
    id: 3,
    name: "Jessica Martinez",
    age: 29,
    bio: "Foodie | Fitness junkie 💪 | Beach lover 🏖️",
    location: "Miami, FL",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
    interests: ["Cooking", "Fitness", "Surfing"],
  },
  {
    id: 4,
    name: "Amanda Williams",
    age: 27,
    bio: "Music lover 🎵 | Festival goer | Weekend warrior",
    location: "Austin, TX",
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop",
    interests: ["Music", "Dancing", "Concerts"],
  },
  {
    id: 5,
    name: "Lisa Anderson",
    age: 30,
    bio: "Entrepreneur | Wine enthusiast 🍷 | Nature lover",
    location: "Seattle, WA",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop",
    interests: ["Business", "Wine", "Camping"],
  },
];

export default function HomeScreen() {
  return (
    <View className="flex-1 bg-gray-50">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {users.map((user) => (
          <View
            key={user.id}
            className="bg-white rounded-2xl mb-4 overflow-hidden shadow-lg"
          >
            {/* User Image */}
            <Image
              source={{ uri: user.image }}
              style={{ width: "100%", height: 400 }}
              resizeMode="cover"
            />

            {/* User Info */}
            <View className="p-4">
              {/* Name and Age */}
              <View className="flex-row items-center justify-between mb-2">
                <View className="flex-row items-center">
                  <Text className="text-2xl font-bold text-gray-800">
                    {user.name}
                  </Text>
                  <Text className="text-2xl text-gray-600 ml-2">
                    {user.age}
                  </Text>
                </View>
                <View className="w-3 h-3 bg-green-500 rounded-full" />
              </View>

              {/* Location */}
              <View className="flex-row items-center mb-3">
                <Ionicons name="location-outline" size={16} color="#6B7280" />
                <Text className="text-gray-600 ml-1">{user.location}</Text>
              </View>

              {/* Bio */}
              <Text className="text-gray-700 text-base mb-3 leading-5">
                {user.bio}
              </Text>

              {/* Interests */}
              <View className="flex-row flex-wrap gap-2 mb-4">
                {user.interests.map((interest, index) => (
                  <View
                    key={index}
                    className="bg-pink-100 px-3 py-1 rounded-full"
                  >
                    <Text className="text-pink-600 text-sm font-medium">
                      {interest}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Action Buttons */}
              <View className="flex-row justify-around pt-3 border-t border-gray-200">
                <TouchableOpacity className="items-center flex-1">
                  <View className="w-14 h-14 bg-red-100 rounded-full items-center justify-center">
                    <Ionicons name="close" size={28} color="#EF4444" />
                  </View>
                  <Text className="text-gray-600 text-xs mt-1">Pass</Text>
                </TouchableOpacity>

                <TouchableOpacity className="items-center flex-1">
                  <View className="w-14 h-14 bg-blue-100 rounded-full items-center justify-center">
                    <Ionicons name="star" size={28} color="#3B82F6" />
                  </View>
                  <Text className="text-gray-600 text-xs mt-1">Super Like</Text>
                </TouchableOpacity>

                <TouchableOpacity className="items-center flex-1">
                  <View className="w-14 h-14 bg-green-100 rounded-full items-center justify-center">
                    <Ionicons name="heart" size={28} color="#10B981" />
                  </View>
                  <Text className="text-gray-600 text-xs mt-1">Like</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
