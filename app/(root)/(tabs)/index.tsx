import { logout } from "@/lib/appwrite";
import { useGlobalContext } from "@/lib/global-provider";
import { Link } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

const Home = () => {
  const { refetch } = useGlobalContext();

  const handleLogout = async () => {
    await logout();
    refetch();
  };

  return (
    <View>
      <Text className="text-4xl mt-20 font-rubik">
        Let’s get you closer to your ideal home
      </Text>
      <Link href="/sign-in">SignIn</Link>
      <TouchableOpacity onPress={handleLogout}>
        <Text>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Home;
