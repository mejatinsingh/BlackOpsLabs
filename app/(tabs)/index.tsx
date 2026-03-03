import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

// Sample crypto data
const cryptoAssets = [
  {
    id: 1,
    name: "Bitcoin",
    symbol: "BTC",
    price: 43250.5,
    change24h: 5.67,
    balance: 0.25,
    icon: "₿",
    color: "#F7931A",
  },
  {
    id: 2,
    name: "Ethereum",
    symbol: "ETH",
    price: 2280.75,
    change24h: -2.34,
    balance: 2.5,
    icon: "Ξ",
    color: "#627EEA",
  },
  {
    id: 3,
    name: "Cardano",
    symbol: "ADA",
    price: 0.52,
    change24h: 8.92,
    balance: 1500,
    icon: "₳",
    color: "#0033AD",
  },
  {
    id: 4,
    name: "Solana",
    symbol: "SOL",
    price: 98.45,
    change24h: 12.45,
    balance: 15,
    icon: "◎",
    color: "#14F195",
  },
  {
    id: 5,
    name: "Polkadot",
    symbol: "DOT",
    price: 7.32,
    change24h: -4.21,
    balance: 100,
    icon: "●",
    color: "#E6007A",
  },
  {
    id: 6,
    name: "Ripple",
    symbol: "XRP",
    price: 0.62,
    change24h: 3.78,
    balance: 5000,
    icon: "✕",
    color: "#00AAE4",
  },
];

export default function HomeScreen() {
  const totalBalance = cryptoAssets.reduce(
    (sum, asset) => sum + asset.price * asset.balance,
    0
  );

  const totalChange = 2456.78; // Example 24h change

  return (
    <View className="flex-1 bg-gray-900">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Portfolio Balance Card */}
        <View className="bg-gradient-to-br from-indigo-600 to-purple-600 m-4 p-6 rounded-3xl">
          <Text className="text-gray-300 text-sm mb-1">
            Total Portfolio Value
          </Text>
          <Text className="text-white text-4xl font-bold mb-2">
            $
            {totalBalance.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </Text>
          <View className="flex-row items-center">
            <Ionicons
              name={totalChange >= 0 ? "trending-up" : "trending-down"}
              size={16}
              color={totalChange >= 0 ? "#10B981" : "#EF4444"}
            />
            <Text
              className={`ml-1 font-semibold ${
                totalChange >= 0 ? "text-green-400" : "text-red-400"
              }`}
            >
              ${Math.abs(totalChange).toFixed(2)} (
              {((totalChange / totalBalance) * 100).toFixed(2)}%)
            </Text>
            <Text className="text-gray-300 text-sm ml-2">24h</Text>
          </View>

          {/* Quick Actions */}
          <View className="flex-row justify-around mt-6">
            <TouchableOpacity className="items-center">
              <View className="bg-white/20 w-12 h-12 rounded-full items-center justify-center mb-2">
                <Ionicons name="arrow-down" size={24} color="white" />
              </View>
              <Text className="text-white text-xs">Deposit</Text>
            </TouchableOpacity>

            <TouchableOpacity className="items-center">
              <View className="bg-white/20 w-12 h-12 rounded-full items-center justify-center mb-2">
                <Ionicons name="arrow-up" size={24} color="white" />
              </View>
              <Text className="text-white text-xs">Withdraw</Text>
            </TouchableOpacity>

            <TouchableOpacity className="items-center">
              <View className="bg-white/20 w-12 h-12 rounded-full items-center justify-center mb-2">
                <Ionicons name="swap-horizontal" size={24} color="white" />
              </View>
              <Text className="text-white text-xs">Swap</Text>
            </TouchableOpacity>

            <TouchableOpacity className="items-center">
              <View className="bg-white/20 w-12 h-12 rounded-full items-center justify-center mb-2">
                <Ionicons name="send" size={24} color="white" />
              </View>
              <Text className="text-white text-xs">Send</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Assets Section Header */}
        <View className="flex-row justify-between items-center px-4 mb-3 mt-2">
          <Text className="text-white text-xl font-bold">Your Assets</Text>
          <TouchableOpacity className="flex-row items-center">
            <Text className="text-indigo-400 text-sm mr-1">View All</Text>
            <Ionicons name="chevron-forward" size={16} color="#818CF8" />
          </TouchableOpacity>
        </View>

        {/* Crypto Assets List */}
        <View className="px-4 pb-6">
          {cryptoAssets.map((asset) => {
            const assetValue = asset.price * asset.balance;
            const isPositive = asset.change24h >= 0;

            return (
              <TouchableOpacity
                key={asset.id}
                className="bg-gray-800 rounded-2xl p-4 mb-3 flex-row items-center"
              >
                {/* Crypto Icon */}
                <View
                  className="w-12 h-12 rounded-full items-center justify-center mr-3"
                  style={{ backgroundColor: `${asset.color}20` }}
                >
                  <Text className="text-2xl" style={{ color: asset.color }}>
                    {asset.icon}
                  </Text>
                </View>

                {/* Crypto Info */}
                <View className="flex-1">
                  <Text className="text-white font-semibold text-base">
                    {asset.name}
                  </Text>
                  <Text className="text-gray-400 text-sm">
                    {asset.balance} {asset.symbol}
                  </Text>
                </View>

                {/* Price Info */}
                <View className="items-end">
                  <Text className="text-white font-semibold text-base">
                    $
                    {assetValue.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </Text>
                  <View className="flex-row items-center">
                    <Ionicons
                      name={isPositive ? "caret-up" : "caret-down"}
                      size={14}
                      color={isPositive ? "#10B981" : "#EF4444"}
                    />
                    <Text
                      className={`text-sm font-medium ml-1 ${
                        isPositive ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {Math.abs(asset.change24h).toFixed(2)}%
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Market Trends Section */}
        <View className="px-4 pb-6">
          <Text className="text-white text-xl font-bold mb-3">
            Market Trends
          </Text>

          <View className="bg-gray-800 rounded-2xl p-4">
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-gray-400 text-sm">Market Cap</Text>
              <Text className="text-white font-semibold">$2.1T</Text>
            </View>
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-gray-400 text-sm">24h Volume</Text>
              <Text className="text-white font-semibold">$89.5B</Text>
            </View>
            <View className="flex-row justify-between items-center">
              <Text className="text-gray-400 text-sm">BTC Dominance</Text>
              <Text className="text-white font-semibold">48.2%</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
