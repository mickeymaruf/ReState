import { categories } from "@/constants/data";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity } from "react-native";

const Filters = () => {
  const { filter } = useLocalSearchParams<{ filter?: string }>();
  const [selectedCategory, setSelectedCategory] = useState(filter || "All");

  const handleCategoryPress = (category: string) => {
    if (selectedCategory === category) {
      setSelectedCategory("All");
      router.setParams({ filter: "" });
      return;
    }

    setSelectedCategory(category);
    router.setParams({ filter: category });
  };

  return (
    <ScrollView
      horizontal
      className="mt-5 px-7"
      contentContainerClassName="gap-5 pr-14"
      showsHorizontalScrollIndicator={false}
    >
      {categories.map((c) => (
        <TouchableOpacity
          key={c.category}
          onPress={() => handleCategoryPress(c.category)}
          className={`px-5 py-2.5 rounded-full ${c.category === selectedCategory ? "bg-primary-300" : "bg-primary-100 border border-primary-200"}`}
        >
          <Text
            className={
              c.category === selectedCategory
                ? "text-white font-rubik-medium mt-0.5"
                : "text-black-300 font-rubik"
            }
          >
            {c.title}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default Filters;
