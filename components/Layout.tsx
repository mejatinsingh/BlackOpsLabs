import Navbar from "@/components/Navbar";
import { ReactNode } from "react";
import { View } from "react-native";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <View className="flex-1">
      <Navbar />
      {children}
    </View>
  );
}
