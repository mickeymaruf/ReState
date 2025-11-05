import images from "@/constants/images";
import React from "react";
import { Image, Text, View } from "react-native";

const NoResult = () => {
  return (
    <View className="items-center my-16">
      <Image
        source={images.noResult}
        className="w-11/12 h-64 mx-auto"
        resizeMode="contain"
      />
      <Text className="text-2xl font-rubik-bold text-black-300 mt-5">
        No Result
      </Text>
      <Text className="text-base text-black-100 mt-2">
        We could not find any result
      </Text>
    </View>
  );
};

export default NoResult;
