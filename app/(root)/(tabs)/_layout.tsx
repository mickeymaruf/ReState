import icons from "@/constants/icons";
import { Tabs } from "expo-router";
import React from "react";
import { Image, View } from "react-native";

const TabIcon = ({ focused, size, icon }) => {
  return (
    <View className="flex-1">
      <Image source={icon} className="size-6" resizeMode="cover" />
    </View>
  );
};

const TabsLayout = () => {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused, size }) => (
            <TabIcon focused={focused} size={size} icon={icons.home} />
          ),
          tabBarStyle: { height: 120 },
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: ({ focused, size }) => (
            <TabIcon focused={focused} size={size} icon={icons.search} />
          ),
          tabBarStyle: { height: 120 },
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused, size }) => (
            <TabIcon focused={focused} size={size} icon={icons.person} />
          ),
          tabBarStyle: { height: 120 },
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
