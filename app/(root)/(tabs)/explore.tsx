import { Card } from "@/components/Cards";
import Filters from "@/components/Filters";
import NoResult from "@/components/NoResult";
import Search from "@/components/Search";
import icons from "@/constants/icons";
import { getProperties } from "@/lib/appwrite";
import { useAppwrite } from "@/lib/useAppwrite";
import { router, useLocalSearchParams } from "expo-router";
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

const Explore = () => {
  const { query, filter } = useLocalSearchParams<{
    query: string;
    filter: string;
  }>();

  const {
    data: properties,
    loading,
    refetch,
  } = useAppwrite({
    fn: getProperties,
    params: { filter, query, limit: 20 },
  });

  useEffect(() => {
    refetch({
      filter,
      query,
      limit: 20,
    });
  }, [query, filter]);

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
              <TouchableOpacity
                onPress={() => router.back()}
                className="rounded-full bg-primary-200 p-3"
              >
                <Image
                  source={icons.backArrow}
                  className="size-7"
                  resizeMode="cover"
                />
              </TouchableOpacity>

              <Text className="text-xl font-rubik-medium">
                Search for Your Ideal Home
              </Text>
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

            <Filters />

            <Text className="mt-8 mb-2 px-7 text-xl font-rubik-semibold">
              Found {properties?.length} Apartments
            </Text>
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

export default Explore;
