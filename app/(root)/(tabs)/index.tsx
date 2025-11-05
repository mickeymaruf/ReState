import { Card, FeaturedCard } from "@/components/Cards";
import Filter from "@/components/Filter";
import Search from "@/components/Search";
import { cards, featuredCards } from "@/constants/data";
import icons from "@/constants/icons";
import { useGlobalContext } from "@/lib/global-provider";
import { Link } from "expo-router";
import React from "react";
import { FlatList, Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  const { user } = useGlobalContext();

  return (
    <SafeAreaView className="bg-white flex-1">
      <FlatList
        numColumns={2}
        data={cards}
        renderItem={({ item }) => <Card {...item} />}
        keyExtractor={(item) => item.title}
        ListHeaderComponent={
          <View className="mt-5">
            <View className="px-7 flex-row items-center justify-between">
              <View className="flex-row items-center gap-3">
                <Image
                  source={{ uri: user?.avatar }}
                  className="size-16 rounded-full bg-primary-200"
                  resizeMode="cover"
                />
                <View>
                  <Text className="font-rubik text-black-200">
                    Good Morning
                  </Text>
                  <Text className="text-xl font-rubik-semibold">
                    {user?.name}
                  </Text>
                </View>
              </View>
              <View className="relative">
                <Image
                  source={icons.bell}
                  className="size-7"
                  resizeMode="cover"
                />
                <View className="absolute top-0 right-0.5 w-2.5 h-2.5 bg-primary-300 rounded-full" />
              </View>
            </View>
            <View className="px-7 mt-6">
              <Search />
            </View>
            <View className="mt-8">
              <View className="px-7 flex-row justify-between items-center">
                <Text className="text-xl font-rubik-semibold">Featured</Text>
                <Link
                  href="/"
                  className="text-lg font-rubik-semibold text-primary-300"
                >
                  See All
                </Link>
              </View>

              <FlatList
                horizontal
                data={featuredCards}
                renderItem={({ item }) => <FeaturedCard {...item} />}
                keyExtractor={(item) => item.title}
                contentContainerClassName="mt-5 gap-5 px-7"
                showsHorizontalScrollIndicator={false}
                bounces={false}
              />
            </View>
            <View className="mt-14">
              <View className="px-7 flex-row justify-between items-center">
                <Text className="text-xl font-rubik-semibold">
                  Our Recommendation
                </Text>
                <Link
                  href="/"
                  className="text-lg font-rubik-semibold text-primary-300"
                >
                  See All
                </Link>
              </View>

              <Filter />
            </View>
          </View>
        }
        contentContainerClassName="mt-5 gap-4 pb-36"
        columnWrapperClassName="flex gap-5 px-7"
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default Home;
