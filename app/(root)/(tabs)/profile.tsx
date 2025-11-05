import { settings } from "@/constants/data";
import icons from "@/constants/icons";
import { logout } from "@/lib/appwrite";
import { useGlobalContext } from "@/lib/global-provider";
import React from "react";
import {
  Image,
  ImageSourcePropType,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface SettingsItemProps {
  title: string;
  icon: ImageSourcePropType;
  onPress?: () => void;
  showArrow?: boolean;
  textStyle?: string;
}

const SettingsItem = ({
  title,
  icon,
  onPress,
  showArrow = true,
  textStyle,
}: SettingsItemProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="flex-row justify-between items-center py-4"
    >
      <View className="flex-row items-center gap-3">
        <Image source={icon} className="size-8" resizeMode="cover" />
        <Text className={`text-lg font-rubik-medium ${textStyle}`}>
          {title}
        </Text>
      </View>
      {showArrow && (
        <Image
          source={icons.rightArrow}
          className="size-5"
          resizeMode="cover"
        />
      )}
    </TouchableOpacity>
  );
};

const Profile = () => {
  const { user, refetch } = useGlobalContext();

  const handleLogout = async () => {
    const result = await logout();
    if (result) {
      refetch();
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="px-7 pt-8 pb-32"
      >
        <View className="flex-row items-center justify-between">
          <Text className="text-2xl font-rubik-semibold">Profile</Text>
          <View className="relative">
            <Image source={icons.bell} className="size-7" resizeMode="cover" />
            <View className="absolute top-0 right-0.5 w-2.5 h-2.5 bg-primary-300 rounded-full" />
          </View>
        </View>

        <View className="items-center mt-8 mb-10 gap-5">
          <View className="relative">
            <Image
              source={{ uri: user?.avatar }}
              className="size-40 rounded-full bg-primary-200"
              resizeMode="cover"
            />
            <TouchableOpacity>
              <Image
                source={icons.edit}
                className="size-10 absolute right-0 bottom-0"
                resizeMode="cover"
              />
            </TouchableOpacity>
          </View>
          <Text className="text-2xl font-rubik-semibold">{user?.name}</Text>
        </View>

        <View className="border-y border-primary-200 py-3">
          {settings.slice(0, 2).map((item) => (
            <SettingsItem key={item.title} {...item} />
          ))}
        </View>

        <View className="pt-3">
          {settings.slice(2).map((item) => (
            <SettingsItem key={item.title} {...item} />
          ))}
        </View>

        <SettingsItem
          title="Logout"
          icon={icons.logout}
          onPress={handleLogout}
          showArrow={false}
          textStyle="text-danger"
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
