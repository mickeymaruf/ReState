import icons from "@/constants/icons";
import React, { useState } from "react";
import { Image, TextInput, TouchableOpacity, View } from "react-native";

const Search = () => {
  const [search, setSearch] = useState("");

  const handleSearch = (text: string) => {
    setSearch(text);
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
        className="w- font-rubik text-black-300"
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
