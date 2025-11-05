import icons from "@/constants/icons";
import images from "@/constants/images";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

interface Props {
  title: string;
  location: string;
  price: string;
  rating: number;
  image: any;
  category: string;
}

export const FeaturedCard = ({
  title,
  location,
  price,
  rating,
  image,
  category,
}: Props) => {
  return (
    <TouchableOpacity className="w-80 h-[400px] relative">
      <Image source={image} className="size-full rounded-3xl" />

      <Image
        source={images.cardGradient}
        className="size-full rounded-3xl absolute bottom-0"
      />

      <View
        className="flex flex-row items-center bg-white/90 px-3 py-1.5 absolute top-5 right-5"
        style={{ borderRadius: 50 }}
      >
        <Image source={icons.star} className="size-3.5" />
        <Text className="text-xs font-rubik-bold text-primary-300 ml-1">
          {rating}
        </Text>
      </View>

      <View className="flex flex-col items-start absolute bottom-5 inset-x-5 gap-y-1">
        <Text
          className="text-xl font-rubik-extrabold text-white"
          numberOfLines={1}
        >
          {title}
        </Text>
        <Text className="text-base font-rubik text-white" numberOfLines={1}>
          {location}
        </Text>

        <View className="flex flex-row items-center justify-between w-full">
          <Text className="text-xl font-rubik-extrabold text-white">
            {price}
          </Text>
          <Image source={icons.heart} className="size-5" />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export const Card = ({
  title,
  location,
  price,
  rating,
  image,
  category,
}: Props) => {
  return (
    <TouchableOpacity
      className="flex-1 w-full relative p-4 shadow-lg shadow-black-100/70 bg-white"
      style={{ borderRadius: 15 }}
    >
      <Image source={image} className="w-full h-40 rounded-3xl" />

      <View
        className="flex flex-row items-center bg-white/90 px-3 py-1.5 absolute top-7 right-7"
        style={{ borderRadius: 50 }}
      >
        <Image source={icons.star} className="size-3.5" />
        <Text className="text-xs font-rubik-bold text-primary-300 ml-1">
          {rating}
        </Text>
      </View>

      <View className="mt-4 flex flex-col items-start gap-y-1.5">
        <Text className="text-xl font-rubik-extrabold" numberOfLines={1}>
          {title}
        </Text>
        <Text className="text-base font-rubik" numberOfLines={1}>
          {location}
        </Text>

        <View className="w-full flex flex-row items-center justify-between">
          <Text className="text-lg font-rubik-bold text-primary-300">
            {price}
          </Text>
          <Image
            source={icons.heart}
            className="w-5 h-5 mr-2"
            tintColor="#191D31"
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};
