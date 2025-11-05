import icons from "@/constants/icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Image, TextInput, TouchableOpacity, View } from "react-native";
import { useDebouncedCallback } from "use-debounce";

const Search = () => {
  const { query } = useLocalSearchParams<{ query: string }>();
  const [search, setSearch] = useState(query);

  const debounced = useDebouncedCallback((text: string) => {
    router.setParams({ query: text });
  }, 500);

  const handleSearch = (text: string) => {
    setSearch(text);
    debounced(text);
  };

  return (
    <View className="bg-accent-100 border border-primary-100 rounded-lg flex flex-row items-center gap-3 py-2 px-4">
      <Image
        source={icons.search}
        className="size-6"
        resizeMode="cover"
        tintColor="#8C8E98"
      />
      <TextInput
        value={search}
        onChangeText={handleSearch}
        placeholder="Search something"
        className="flex-1 font-rubik text-black-300"
      />
      <TouchableOpacity className="ml-auto">
        <Image
          source={icons.filter}
          className="size-6"
          resizeMode="cover"
          tintColor="#8C8E98"
        />
      </TouchableOpacity>
    </View>
  );
};

export default Search;
