import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const Home = () => {
  return (
    <View>
      <Text className="text-4xl mt-20 font-rubik">
        Let’s get you closer to your ideal home
      </Text>
      <Link href="/sign-in">SignIn</Link>
    </View>
  );
};

export default Home;
