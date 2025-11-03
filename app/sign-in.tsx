import icons from "@/constants/icons";
import images from "@/constants/images";
import { login } from "@/lib/appwrite";
import { useGlobalContext } from "@/lib/global-provider";
import { Redirect } from "expo-router";
import React from "react";
import {
  Alert,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignIn = () => {
  const { user, isLoggedIn, loading, refetch } = useGlobalContext();

  if (!loading && isLoggedIn) return <Redirect href="/" />;

  console.log(user);

  const handleLogin = async () => {
    const result = await login();

    if (result) {
      refetch();
    } else {
      Alert.alert("Error", "Failed to login!");
    }
  };

  return (
    <SafeAreaView className="bg-white flex-1">
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}>
        <View className="w-[95%] h-[600px] mx-auto mt-12">
          <Image
            source={images.onboarding}
            className="w-full h-full"
            resizeMode="contain"
          />
        </View>
        <View className="px-10">
          <Text className="text-center text-base font-rubik uppercase text-black-200">
            Welcome to Real Scout
          </Text>
          <Text className="text-center text-3xl font-rubik-bold text-black-300 mt-5">
            Let’s get you closer {"\n"}
            to <Text className="text-primary-300">your ideal home</Text>
          </Text>
          <Text className="text-center text-base font-rubik text-black-200 mt-8">
            Login to Real Scout with Google
          </Text>
          <TouchableOpacity
            onPress={handleLogin}
            className="p-5 rounded-full flex-row gap-2 justify-center items-center bg-primary-100 mt-8"
          >
            <Image source={icons.google} className="size-6" />
            <Text className="font-rubik-medium">Sign Up with Google</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignIn;
