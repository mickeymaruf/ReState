import { categories } from "@/constants/data";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity } from "react-native";

const Filter = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const handleCategoryPress = (category: string) => {
    if (selectedCategory === category) {
      setSelectedCategory("All");
      return;
    }

    setSelectedCategory(category);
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

export default Filter;
