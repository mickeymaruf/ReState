import { Card, FeaturedCard } from "@/components/Cards";
import Filters from "@/components/Filters";
import NoResult from "@/components/NoResult";
import Search from "@/components/Search";
import icons from "@/constants/icons";
import { getLatestProperties, getProperties } from "@/lib/appwrite";
import { useGlobalContext } from "@/lib/global-provider";
import { useAppwrite } from "@/lib/useAppwrite";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  const { user } = useGlobalContext();
  const { query, filter } = useLocalSearchParams<{
    query: string;
    filter: string;
  }>();

  const { data: latestPrperties = [] } = useAppwrite({
    fn: getLatestProperties,
  });

  const {
    data: properties,
    loading,
    refetch,
  } = useAppwrite({
    fn: getProperties,
    params: { filter, query, limit: 6 },
  });

  useEffect(() => {
    refetch({
      filter,
      query,
      limit: 6,
    });
  }, [query, filter]);

  console.log(filter);

  return (
    <SafeAreaView className="bg-white flex-1">
      <FlatList
        numColumns={2}
        data={properties}
        renderItem={({ item }) => <Card item={item} />}
        keyExtractor={(item) => item.$id}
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

            {latestPrperties?.length > 0 && (
              <View className="mt-8 mb-6">
                <View className="px-7 flex-row justify-between items-center">
                  <Text className="text-xl font-rubik-semibold">Featured</Text>
                  <TouchableOpacity>
                    <Text className="text-lg font-rubik-semibold text-primary-300">
                      See All
                    </Text>
                  </TouchableOpacity>
                </View>

                <FlatList
                  horizontal
                  data={latestPrperties}
                  renderItem={({ item }) => <FeaturedCard item={item} />}
                  keyExtractor={(item) => item.$id}
                  contentContainerClassName="mt-5 gap-5 px-7"
                  showsHorizontalScrollIndicator={false}
                  bounces={false}
                />
              </View>
            )}
            <View className="mt-8">
              <View className="px-7 flex-row justify-between items-center">
                <Text className="text-xl font-rubik-semibold">
                  Our Recommendation
                </Text>
                <TouchableOpacity>
                  <Text className="text-lg font-rubik-semibold text-primary-300">
                    See All
                  </Text>
                </TouchableOpacity>
              </View>

              <Filters />
            </View>
          </View>
        }
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator size="large" className="text-primary-300 mt-5" />
          ) : (
            <NoResult />
          )
        }
        contentContainerClassName="mt-5 gap-4 pb-36"
        columnWrapperClassName="flex gap-5 px-7"
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default Home;
